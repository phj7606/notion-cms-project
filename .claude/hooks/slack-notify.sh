#!/usr/bin/env bash
# =============================================================================
# Claude Code → Slack 알림 스크립트
#
# 처리 이벤트:
#   - Notification (permission_prompt): 권한 요청 시 Slack 알림
#   - Stop: 작업 완료 시 Slack 알림
#
# 환경변수:
#   SLACK_WEBHOOK_URL — 프로젝트 .claude/hooks/.env 또는 ~/.claude/hooks/.env
#
# 중요: 항상 exit 0으로 종료 — 실패해도 Claude Code 동작에 영향 없음
# =============================================================================

# 어떤 오류도 Claude Code를 블로킹하지 않도록 전역 trap 설정
trap 'exit 0' ERR INT TERM

LOG_FILE="${HOME}/.claude/hooks/slack-notify.log"
MAX_LOG_LINES=500

# --- 로깅 함수 ---
log() {
  local level="$1" message="$2"
  echo "[$(date '+%Y-%m-%d %H:%M:%S')] [${level}] ${message}" >> "${LOG_FILE}" 2>/dev/null || true
}

# --- 로그 파일 크기 제한 ---
trim_log() {
  if [ -f "${LOG_FILE}" ]; then
    local count
    count=$(wc -l < "${LOG_FILE}" 2>/dev/null || echo "0")
    if [ "${count}" -gt "${MAX_LOG_LINES}" ]; then
      tail -n "${MAX_LOG_LINES}" "${LOG_FILE}" > "${LOG_FILE}.tmp" 2>/dev/null && \
        mv "${LOG_FILE}.tmp" "${LOG_FILE}" 2>/dev/null || true
    fi
  fi
}

# --- 프로젝트 레벨 .env 로드 ---
# CLAUDE_PROJECT_DIR: Claude Code가 훅 실행 시 자동으로 주입하는 프로젝트 루트 경로
load_env() {
  if [ -n "$CLAUDE_PROJECT_DIR" ] && [ -f "$CLAUDE_PROJECT_DIR/.claude/hooks/.env" ]; then
    # shellcheck disable=SC1090
    source "$CLAUDE_PROJECT_DIR/.claude/hooks/.env" 2>/dev/null || true
    log "INFO" "프로젝트 .env 로드: $CLAUDE_PROJECT_DIR/.claude/hooks/.env"
  elif [ -f "$HOME/.claude/hooks/.env" ]; then
    # shellcheck disable=SC1090
    source "$HOME/.claude/hooks/.env" 2>/dev/null || true
    log "INFO" "전역 .env 로드: ~/.claude/hooks/.env"
  fi
}

# --- Webhook URL 유효성 검사 ---
validate_webhook_url() {
  if [ -z "${SLACK_WEBHOOK_URL}" ]; then
    log "WARN" "SLACK_WEBHOOK_URL 미설정. .claude/hooks/.env 파일을 확인하세요."
    exit 0
  fi
  if [[ ! "${SLACK_WEBHOOK_URL}" =~ ^https://hooks\.slack\.com/ ]]; then
    log "WARN" "SLACK_WEBHOOK_URL 형식 오류: ${SLACK_WEBHOOK_URL}"
    exit 0
  fi
}

# --- Slack 메시지 전송 ---
# --max-time 5: 5초 타임아웃으로 Claude Code 응답 지연 최소화
send_slack_message() {
  local payload="$1"
  local http_status
  http_status=$(curl \
    --silent --show-error \
    --max-time 5 --connect-timeout 3 \
    --retry 1 --retry-delay 1 \
    --write-out "%{http_code}" \
    --output /dev/null \
    --header "Content-Type: application/json" \
    --data "${payload}" \
    "${SLACK_WEBHOOK_URL}" 2>>"${LOG_FILE}") || true

  if [ "${http_status}" = "200" ]; then
    log "INFO" "Slack 전송 성공 (HTTP ${http_status})"
  else
    log "WARN" "Slack 전송 실패 (HTTP ${http_status})"
  fi
}

# --- 텍스트 길이 제한 (Slack 3000자 제한 대응) ---
truncate_text() {
  local text="$1" max="${2:-300}"
  [ ${#text} -gt ${max} ] && echo "${text:0:${max}}..." || echo "${text}"
}

get_project_name() { basename "${1:-unknown}" 2>/dev/null || echo "알 수 없음"; }
get_hostname()     { hostname -s 2>/dev/null || echo "localhost"; }

# =============================================================================
# Notification (permission_prompt) 이벤트 처리
#
# stdin 주요 필드:
#   message          — "Claude needs your permission to use Bash" 등 사람이 읽기 좋은 메시지
#   notification_type — "permission_prompt"
#   cwd              — 현재 작업 디렉토리
# =============================================================================
handle_notification() {
  local stdin_json="$1"

  local message session_id cwd
  message=$(echo "${stdin_json}" | jq -r '.message // "권한 요청 알림"' 2>/dev/null || echo "권한 요청 알림")
  session_id=$(echo "${stdin_json}" | jq -r '.session_id // ""' 2>/dev/null || echo "")
  cwd=$(echo "${stdin_json}" | jq -r '.cwd // ""' 2>/dev/null || echo "")

  local project_name short_cwd
  project_name=$(get_project_name "${cwd}")
  short_cwd=$(truncate_text "${cwd}" 60)
  message=$(truncate_text "${message}" 200)

  log "INFO" "Notification(permission_prompt) 처리: project=${project_name}"

  # Slack Block Kit 메시지 조립
  local payload
  payload=$(jq -n \
    --arg message "${message}" \
    --arg project_name "${project_name}" \
    --arg short_cwd "${short_cwd}" \
    --arg session_id "${session_id}" \
    --arg hostname "$(get_hostname)" \
    '{
      "blocks": [
        {
          "type": "header",
          "text": { "type": "plain_text", "text": "🔐 Claude Code 권한 요청", "emoji": true }
        },
        {
          "type": "section",
          "fields": [
            { "type": "mrkdwn", "text": ("*프로젝트*\n📁 " + $project_name) },
            { "type": "mrkdwn", "text": ("*호스트*\n🖥️ " + $hostname) }
          ]
        },
        {
          "type": "section",
          "text": { "type": "mrkdwn", "text": ("*내용*\n> " + $message) }
        },
        {
          "type": "context",
          "elements": [
            { "type": "mrkdwn", "text": ("📂 `" + $short_cwd + "` · 세션 `" + ($session_id | .[0:8]) + "...`") }
          ]
        },
        { "type": "divider" }
      ]
    }' 2>/dev/null) || { log "ERROR" "페이로드 생성 실패"; exit 0; }

  send_slack_message "${payload}"
}

# =============================================================================
# Stop 이벤트 처리
#
# stdin 주요 필드:
#   stop_hook_active — true이면 무한루프 방지를 위해 스킵
#   transcript_path  — JSONL 대화 파일 경로 (마지막 응답 추출용)
# =============================================================================
handle_stop() {
  local stdin_json="$1"

  # stop_hook_active=true: Stop hook 결과로 Claude가 재응답 후 다시 Stop → 무한루프 방지
  local stop_hook_active
  stop_hook_active=$(echo "${stdin_json}" | jq -r '.stop_hook_active // false' 2>/dev/null || echo "false")
  if [ "${stop_hook_active}" = "true" ]; then
    log "INFO" "stop_hook_active=true, 무한루프 방지를 위해 스킵"
    exit 0
  fi

  local session_id transcript_path cwd
  session_id=$(echo "${stdin_json}" | jq -r '.session_id // ""' 2>/dev/null || echo "")
  transcript_path=$(echo "${stdin_json}" | jq -r '.transcript_path // ""' 2>/dev/null || echo "")
  cwd=$(echo "${stdin_json}" | jq -r '.cwd // ""' 2>/dev/null || echo "")

  local project_name
  project_name=$(get_project_name "${cwd}")

  # transcript JSONL 마지막 20줄에서 assistant 메시지 추출
  local last_message="(요약 없음)"
  if [ -n "${transcript_path}" ] && [ -f "${transcript_path}" ]; then
    local extracted
    extracted=$(tail -n 20 "${transcript_path}" 2>/dev/null | \
      jq -r 'select(.role == "assistant") |
             .content // [] |
             map(select(.type == "text")) |
             last |
             .text // ""' 2>/dev/null | tail -1 || echo "")
    if [ -n "${extracted}" ] && [ "${extracted}" != "null" ]; then
      last_message=$(truncate_text "${extracted}" 300)
    fi
  fi

  local short_cwd current_time
  short_cwd=$(truncate_text "${cwd}" 60)
  current_time=$(date '+%H:%M:%S' 2>/dev/null || echo "")

  log "INFO" "Stop 처리: project=${project_name}"

  local payload
  payload=$(jq -n \
    --arg project_name "${project_name}" \
    --arg last_message "${last_message}" \
    --arg short_cwd "${short_cwd}" \
    --arg session_id "${session_id}" \
    --arg hostname "$(get_hostname)" \
    --arg current_time "${current_time}" \
    '{
      "blocks": [
        {
          "type": "header",
          "text": { "type": "plain_text", "text": "✅ Claude Code 작업 완료", "emoji": true }
        },
        {
          "type": "section",
          "fields": [
            { "type": "mrkdwn", "text": ("*프로젝트*\n📁 " + $project_name) },
            { "type": "mrkdwn", "text": ("*완료 시각*\n🕐 " + $current_time) }
          ]
        },
        {
          "type": "section",
          "text": { "type": "mrkdwn", "text": ("*마지막 응답 요약*\n> " + $last_message) }
        },
        {
          "type": "context",
          "elements": [
            { "type": "mrkdwn", "text": ("🖥️ `" + $hostname + "` · 📂 `" + $short_cwd + "` · 세션 `" + ($session_id | .[0:8]) + "...`") }
          ]
        },
        { "type": "divider" }
      ]
    }' 2>/dev/null) || { log "ERROR" "페이로드 생성 실패"; exit 0; }

  send_slack_message "${payload}"
}

# =============================================================================
# 메인
# =============================================================================
main() {
  # 로그 정리 비동기 실행 (스크립트 속도에 영향 없도록)
  trim_log &

  # jq 설치 확인 (JSON 파싱 필수)
  if ! command -v jq &>/dev/null; then
    log "ERROR" "jq 미설치. brew install jq 실행 후 다시 시도하세요."
    exit 0
  fi

  # 프로젝트 .env 로드 → SLACK_WEBHOOK_URL 주입
  load_env

  # Webhook URL 유효성 검사
  validate_webhook_url

  # stdin에서 JSON 읽기
  local stdin_json
  stdin_json=$(cat 2>/dev/null || echo "{}")

  # JSON 유효성 검사
  if ! echo "${stdin_json}" | jq -e . &>/dev/null; then
    log "ERROR" "유효하지 않은 JSON 수신"
    exit 0
  fi

  # 이벤트 타입으로 분기
  local event_name
  event_name=$(echo "${stdin_json}" | jq -r '.hook_event_name // ""' 2>/dev/null || echo "")
  log "INFO" "이벤트 수신: ${event_name}"

  case "${event_name}" in
    "Notification") handle_notification "${stdin_json}" ;;
    "Stop")         handle_stop "${stdin_json}" ;;
    *)              log "WARN" "처리하지 않는 이벤트: ${event_name}" ;;
  esac

  exit 0
}

main "$@"

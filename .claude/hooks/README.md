# Claude Code Slack 알림 설정 가이드

Claude Code 작업 이벤트(도구 실행, 권한 요청 등)를 Slack으로 수신하기 위한 Webhook 설정 가이드입니다.

---

## Step 1 — Slack 앱 생성

1. https://api.slack.com/apps 접속 → **Create New App** 클릭
2. **From scratch** 선택
3. App Name 입력 (예: `Claude Code 알림`) + 알림을 받을 워크스페이스 선택 → **Create App**

---

## Step 2 — Incoming Webhooks 활성화

1. 왼쪽 메뉴 **Features → Incoming Webhooks** 클릭
2. **Activate Incoming Webhooks** 토글을 **On**으로 변경

---

## Step 3 — Webhook URL 발급

1. 같은 페이지 하단 **Add New Webhook to Workspace** 클릭
2. 알림을 받을 채널 선택 (예: `#claude-alerts`) → **Allow**
3. 생성된 URL 복사 (형식: `https://hooks.slack.com/services/T.../B.../...`)

---

## Step 4 — .env 파일에 등록

`.claude/hooks/.env` 파일을 열고 플레이스홀더를 발급받은 URL로 교체합니다:

```bash
# 변경 전
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/YOUR/WEBHOOK/URL

# 변경 후 (발급받은 URL로 교체)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/T1234ABCD/B5678EFGH/xxxxxxxxxxxxxxxxxxxx
```

> ⚠️ `.env` 파일은 `.gitignore`에 등록되어 있어 Git에 커밋되지 않습니다 — 안전합니다.

---

## Step 5 — 동작 확인 (터미널)

프로젝트 루트 디렉토리에서 아래 명령어를 실행해 테스트 알림을 전송합니다:

```bash
# 프로젝트 루트에서 실행
CLAUDE_PROJECT_DIR="$(pwd)" bash -c '
  echo "{
    \"hook_event_name\": \"Notification\",
    \"session_id\": \"test-001\",
    \"cwd\": \"$(pwd)\",
    \"notification_type\": \"permission_prompt\",
    \"message\": \"테스트 알림입니다\"
  }" | bash .claude/hooks/slack-notify.sh
'

# 로그 확인 (마지막 5줄)
tail -5 ~/.claude/hooks/slack-notify.log
```

성공 시 로그에 아래와 같이 출력됩니다:

```
[2026-02-24 14:30:00] [INFO] 프로젝트 .env 로드: .../claude-nextjs-starters/.claude/hooks/.env
[2026-02-24 14:30:00] [INFO] 이벤트 수신: Notification
[2026-02-24 14:30:00] [INFO] Notification(permission_prompt) 처리: project=claude-nextjs-starters
[2026-02-24 14:30:01] [INFO] Slack 전송 성공 (HTTP 200)   ← 이 줄이 나와야 성공
```

---

## 문제 해결

| 증상 | 원인 | 해결 |
|------|------|------|
| `SLACK_WEBHOOK_URL 미설정` | .env 파일 없거나 변수명 오타 | `.claude/hooks/.env` 파일 내용 확인 |
| `HTTP 404` | Webhook URL이 삭제/만료됨 | Step 3에서 새 URL 재발급 |
| `HTTP 403` | 워크스페이스 권한 문제 | Slack 앱 → OAuth & Permissions 확인 |
| `jq 미설치` | jq 패키지 없음 | `brew install jq` 실행 |

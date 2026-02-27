#!/bin/bash
# PostToolUse 훅: Write/Edit 도구 실행 후 ESLint --fix 자동 실행
#
# 처리 조건:
#   - tool_name: Write 또는 Edit
#   - 파일 확장자: .ts, .tsx, .js, .jsx
#
# 중요: 항상 exit 0으로 종료 — ESLint 오류가 있어도 Claude Code를 블로킹하지 않음

# 어떤 오류도 Claude Code를 블로킹하지 않도록 전역 trap 설정
trap 'exit 0' ERR INT TERM

# stdin에서 Hook JSON 읽기 (실패 시 빈 객체로 폴백)
stdin_json=$(cat 2>/dev/null || echo "{}")

# jq로 파일 경로 추출 — Write/Edit 모두 tool_input.file_path 필드 사용
file_path=$(echo "${stdin_json}" | jq -r '.tool_input.file_path // empty' 2>/dev/null)

# 파일 경로가 없으면 처리 대상 아님
[ -z "$file_path" ] && exit 0

# TS/JS 파일에만 ESLint --fix 적용 (JSON, CSS 등은 ESLint 대상 아님)
if [[ "$file_path" =~ \.(ts|tsx|js|jsx)$ ]]; then
  # ESLint가 eslint.config.mjs를 찾을 수 있도록 프로젝트 루트로 이동
  cd "$CLAUDE_PROJECT_DIR" 2>/dev/null || exit 0
  # eslint 수정 불가 오류(exit 1)도 훅 실패로 전파되지 않도록 || true 처리
  npx eslint --fix "$file_path" 2>/dev/null || true
fi

exit 0

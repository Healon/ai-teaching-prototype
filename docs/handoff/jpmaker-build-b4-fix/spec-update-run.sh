#!/usr/bin/env bash
set -u
export PATH="$HOME/.local/bin:$PATH"
export HYPERFRAMES_NO_TELEMETRY=1
export TZ=Asia/Taipei
export TMPDIR=/workspace/jpmaker-build/tmp-b4fix
export NOTIFY_TAIL_CHARS=4000
mkdir -p "$TMPDIR"
cd /workspace/jpmaker-build
H=/workspace/jpmaker-build/docs/handoff/jpmaker-build-b4-fix
LOG=$H/spec-update.log
DONE=$H/SPEC-UPDATED
if [ -e "$DONE" ]; then mv -n "$DONE" "$DONE.bak-$(date +%Y%m%d%H%M%S)"; fi
/home/box/.local/bin/notify-run \
  --owner 053b40c7-3f1b-461b-a327-efd2f166ad49 \
  --task jpmaker-build-b4-fix-spec \
  --log "$LOG" \
  -- claude --model opus --effort high --dangerously-skip-permissions \
       --add-dir /workspace/jpmaker-build \
       -p "$(cat "$H/spec-update-prompt.txt")"
CODE=$?
echo "EXIT=$CODE" >> "$LOG"
date '+%F %T %z' >> "$LOG"
: > "$DONE"
exit "$CODE"

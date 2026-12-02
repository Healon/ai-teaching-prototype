#!/usr/bin/env bash
set -u
export PATH="$HOME/.local/bin:$PATH"
export HYPERFRAMES_NO_TELEMETRY=1
export TZ=Asia/Taipei
export TMPDIR=/workspace/jpmaker-build/docs/handoff/jpmaker-spec-tmp/b1-review
export NOTIFY_TAIL_CHARS=4000
mkdir -p "$TMPDIR"
cd /workspace/jpmaker-build
H=/workspace/jpmaker-build/docs/handoff/jpmaker-build-b1-review
LOG=$H/run.log
PROMPT=$H/prompt.txt
DONE=$H/DONE
if [ -e "$DONE" ]; then
  mv -n "$DONE" "$DONE.bak-$(date +%Y%m%d%H%M%S)"
fi
/home/box/.local/bin/notify-run \
  --owner 053b40c7-3f1b-461b-a327-efd2f166ad49 \
  --task jpmaker-build-b1-review \
  --log "$LOG" \
  -- claude --model opus --effort high --dangerously-skip-permissions \
       --add-dir /workspace/jpmaker-build \
       --add-dir /workspace/jpmaker-inventory \
       -p "$(cat "$PROMPT")"
CODE=$?
echo "EXIT=$CODE" >> "$LOG"
date '+%F %T %z' >> "$LOG"
: > "$DONE"
exit "$CODE"

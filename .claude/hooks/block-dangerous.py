#!/usr/bin/env python3
"""仁品創課 PreToolUse hook：只擋危險指令與讀秘密檔。
被擋：印原因到 stderr，exit 2（Claude 會看到原因）。放行：exit 0，不輸出。
只讀 stdin 的 JSON；不連網、不寫檔、不讀其他檔。逾時由 settings.json 設定（5 秒）。"""
import json
import re
import sys

END = r"(?![\w.-])"  # 指令名後面不能接字母、數字、. 或 -（所以 settings、envsubst 不會被擋）
# 指令「分段開頭」是這些就擋（分段＝用 ; && || | & 換行 ( ) $( ` 切開）
BLOCK_START = [
    (r"(env|printenv|set)" + END, "會印出環境變數，可能含秘密（env／printenv／set）"),
    (r"curl" + END, "不准連外部網路（curl）"),
    (r"((npx|bunx|pnpm\s+dlx)\s+|npm\s+exec\s+)?vercel" + END, "部署相關，需業主授權（vercel）"),
    (r"git(\s.*)?\spush" + END, "推送需業主授權（git push）"),
]
# 指令或路徑中出現這些就擋（秘密檔）
SECRET = re.compile(r"(^|[\s/'\"=<:~])(\.env|\.vercel|\.signing-key\.json|auth\.json|\.secrets)")
# 分段開頭可略過的前綴：空白、引號、VAR=值、sudo、bash -c 等
PREFIX = re.compile(r"^(\s|[{!'\"]|\w+=\S*\s|(sudo|command|exec|nohup|time|xargs|then|do|else)\s|(ba|z)?sh\s+-\w*c\s)+")


def block(reason):
    print(f"已被專案 hook 擋下：{reason}。如確有需要，請先問業主。", file=sys.stderr)
    sys.exit(2)


def is_rm_rf(seg):
    t = seg.split()
    if not t or t[0] != "rm":
        return False
    flags = [x for x in t[1:] if x.startswith("-")]
    short = "".join(x[1:] for x in flags if not x.startswith("--"))
    has_r = "r" in short.lower() or "--recursive" in flags
    has_f = "f" in short or "--force" in flags
    return has_r and has_f


try:
    data = json.load(sys.stdin)
except Exception:
    block("hook 讀不到輸入，保守擋下")

tool = data.get("tool_name", "")
args = data.get("tool_input") or {}

if tool == "Read":
    if SECRET.search(str(args.get("file_path", ""))):
        block("不准讀秘密檔（.env*、.vercel*、.signing-key.json、auth.json、.secrets）")
elif tool == "Bash":
    cmd = str(args.get("command", ""))
    if SECRET.search(cmd):
        block("指令碰到秘密檔（.env*、.vercel*、.signing-key.json、auth.json、.secrets）")
    for seg in re.split(r"&&|\|\||[;|&\n()`]", cmd):
        seg = PREFIX.sub("", seg)
        if is_rm_rf(seg):
            block("不准 rm -rf；要刪除請先列完整路徑問業主")
        for pattern, reason in BLOCK_START:
            if re.match(pattern, seg):
                block(reason)
sys.exit(0)

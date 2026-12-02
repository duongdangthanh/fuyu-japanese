#!/bin/zsh
cd "${0:A:h}"
if curl -fsS http://127.0.0.1:8765/ 2>/dev/null | /usr/bin/grep -q 'Lớp Cô Đậu Đậu'; then
  open http://127.0.0.1:8765/
  exit 0
fi
(sleep 1; open http://127.0.0.1:8765/) &
python3 -m http.server 8765 --bind 127.0.0.1

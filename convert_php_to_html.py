from pathlib import Path
import re

root = Path(r"c:/Users/vkvis/OneDrive/Desktop/erp-system")
for path in sorted(root.glob("*.html")):
    text = path.read_text(encoding="utf-8")
    if "<?php" not in text and "<?=" not in text and "?>" not in text:
        continue

    new_text = re.sub(r"<\?php.*?\?>", "<!-- PHP content removed -->", text, flags=re.S)
    new_text = new_text.replace("<?=", "")
    new_text = new_text.replace("?>", "")

    if new_text != text:
        path.write_text(new_text, encoding="utf-8")
        print(path.name)

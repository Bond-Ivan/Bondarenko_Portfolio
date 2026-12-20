"""Subset Noto Sans SC for the portfolio and the résumé generator."""

import os
import re
from pathlib import Path

from fontTools import subset
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parents[1]
fonts = Path(os.environ["RESUME_FONT_DIR"])
sources = ("src/content.ts", "src/uiText.ts", "src/App.tsx", "src/resumeData.json", "scripts/generate_resumes.py")
text = "".join((root / path).read_text(encoding="utf-8") for path in sources)
chars = set(re.findall(r"[\u2e80-\u9fff\uff00-\uffef]", text)) | set("“”‘’")
font = TTFont(fonts / "NotoSansSC.ttf")
missing = set(map(ord, chars)) - font.getBestCmap().keys()
if missing:
    raise ValueError(f"Missing characters: {''.join(map(chr, sorted(missing)))}")

subsetter = subset.Subsetter()
subsetter.populate(text="".join(sorted(chars)) + "·•—–…" + "".join(map(chr, range(32, 127))))
subsetter.subset(font)
for weight, name in [(400, "Regular"), (700, "Bold")]:
    instance = instantiateVariableFont(font, {"wght": weight})
    instance.save(fonts / f"NotoSansSC-{name}.ttf")
font.flavor = "woff2"
font.save(root / "src/assets/fonts/noto-sc.woff2")

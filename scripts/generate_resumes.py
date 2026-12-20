"""Build the downloadable CV PDFs from src/resumeData.json.

Requires ReportLab and a Noto Sans. For zh, set RESUME_FONT_DIR to the directory containing
NotoSansSC-Regular.ttf and NotoSansSC-Bold.ttf.
"""

from __future__ import annotations

import json
import os
import sys
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    KeepTogether,
    NextPageTemplate,
    PageTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
)


ROOT = Path(__file__).resolve().parents[1]
DATA = json.loads((ROOT / "src/resumeData.json").read_text(encoding="utf-8"))
DEST = ROOT / "public/resume"
FONT_DIRS = [
    Path(os.environ["RESUME_FONT_DIR"]) if os.environ.get("RESUME_FONT_DIR") else ROOT / "scripts/fonts",
    Path.home() / ".cache/codex-runtimes/codex-primary-runtime/dependencies/native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/Resources/fonts/truetype",
    Path("/usr/share/fonts/truetype/noto"),
    Path("/usr/local/share/fonts"),
]


def font_file(name: str) -> str:
    for directory in FONT_DIRS:
        candidate = directory / name
        if candidate.is_file():
            return str(candidate)
    raise FileNotFoundError(f"Install Noto Sans to generate the PDFs: {name}")


def register_fonts(language: str) -> None:
    family = 'NotoSansSC' if language == 'zh' else 'NotoSans'
    for suffix, weight in [('', 'Regular'), ('-Bold', 'Bold')]:
        pdfmetrics.registerFont(TTFont('NotoSans' + suffix, font_file(f'{family}-{weight}.ttf')))
    pdfmetrics.registerFontFamily('NotoSans', normal='NotoSans', bold='NotoSans-Bold')


NAVY = colors.HexColor("#0a101f")
INK = colors.HexColor("#11141b")
BLUE = colors.HexColor("#193ec1")
ORANGE = colors.HexColor("#ff782e")
MUTED = colors.HexColor("#586273")
RULE = colors.HexColor("#d7dbe0")
WIDTH, HEIGHT = A4


def local(value: dict[str, str], language: str) -> str:
    return value[language]


def markup(value: str) -> str:
    return escape(value)


def styles() -> dict[str, ParagraphStyle]:
    base = dict(fontName="NotoSans", textColor=INK, alignment=TA_LEFT, allowWidows=0, allowOrphans=0)
    def make(name: str, **overrides) -> ParagraphStyle:
        return ParagraphStyle(name, **{**base, **overrides})
    return {
        "label": make("label", fontName="NotoSans-Bold", fontSize=8.1, leading=11, textColor=BLUE, spaceAfter=5),
        "heading": make("heading", fontName="NotoSans-Bold", fontSize=18, leading=22, spaceAfter=13),
        "subheading": make("subheading", fontName="NotoSans-Bold", fontSize=11.3, leading=15),
        "period": make("period", fontSize=8.5, leading=12, textColor=MUTED, alignment=2),
        "role": make("role", fontName="NotoSans-Bold", fontSize=9, leading=13, textColor=BLUE, spaceAfter=8),
        "body": make("body", fontSize=9, leading=13.5, spaceAfter=8),
        "summary": make("summary", fontSize=10.3, leading=15.4, spaceAfter=4),
        "bullet": make("bullet", fontSize=8.8, leading=12.7, leftIndent=13, firstLineIndent=0, bulletIndent=1, spaceAfter=5),
        "small": make("small", fontSize=8.1, leading=11.8, textColor=MUTED, spaceAfter=6),
        "skill_label": make("skill_label", fontName="NotoSans-Bold", fontSize=8.7, leading=12.3),
    }


def draw_link(canvas, x: float, y: float, label: str, url: str) -> None:
    canvas.setFillColor(colors.white)
    canvas.setFont("NotoSans", 9)
    canvas.drawString(x, y, label)
    canvas.linkURL(url, (x, y - 3, x + pdfmetrics.stringWidth(label, "NotoSans", 9), y + 10), relative=0, thickness=0)


def first_page(canvas, doc, language: str) -> None:
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 634, WIDTH, HEIGHT - 634, fill=1, stroke=0)
    canvas.setFillColor(ORANGE)
    canvas.rect(44, 803, 36, 4, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("NotoSans-Bold", 25)
    canvas.drawString(44, 765, local(DATA["name"], language))
    canvas.setFont("NotoSans", 12)
    canvas.drawString(44, 742, local(DATA["title"], language))
    canvas.setFillColor(colors.HexColor("#c3cbda"))
    canvas.setFont("NotoSans", 9)
    canvas.drawString(44, 723, local(DATA["location"], language))
    canvas.drawImage(str(ROOT / "public/design/01-07.jpeg"), 470, 721, width=77, height=105)
    canvas.setStrokeColor(ORANGE)
    canvas.setLineWidth(1.2)
    canvas.rect(468, 719, 81, 109, fill=0, stroke=1)
    contacts = DATA["contacts"]
    draw_link(canvas, 44, 696, contacts["email"], "mailto:" + contacts["email"])
    draw_link(canvas, 295, 696, "Telegram  " + contacts["telegram"], contacts["telegramUrl"])
    draw_link(canvas, 44, 675, "GitHub  " + contacts["github"], contacts["githubUrl"])
    draw_link(canvas, 295, 675, ("作品集  " if language == "zh" else "Portafolio  " if language == "es" else "Portfolio  ") + contacts["portfolio"], contacts["portfolioUrl"])
    footer(canvas, doc, language)
    canvas.restoreState()


def later_page(canvas, doc, language: str) -> None:
    canvas.saveState()
    canvas.setFillColor(NAVY)
    canvas.rect(0, 781, WIDTH, HEIGHT - 781, fill=1, stroke=0)
    canvas.setFillColor(ORANGE)
    canvas.rect(44, 808, 27, 3, fill=1, stroke=0)
    canvas.setFillColor(colors.white)
    canvas.setFont("NotoSans-Bold", 12)
    canvas.drawString(44, 791, local(DATA["name"], language))
    canvas.setFont("NotoSans", 8.5)
    canvas.drawRightString(WIDTH - 44, 792, local(DATA["title"], language))
    footer(canvas, doc, language)
    canvas.restoreState()


def footer(canvas, doc, language: str) -> None:
    canvas.setStrokeColor(RULE)
    canvas.line(44, 34, WIDTH - 44, 34)
    canvas.setFillColor(MUTED)
    canvas.setFont("NotoSans", 7.5)
    canvas.drawString(44, 19, DATA["contacts"]["portfolio"])
    canvas.drawRightString(WIDTH - 44, 19, f"{doc.page:02d}")


SECTIONS = {
    "ru": [
        ("ПРОФИЛЬ", "Обо мне"),
        ("КАРЬЕРА", "Опыт работы"),
        ("ИНСТРУМЕНТЫ", "Навыки"),
        ("ОБУЧЕНИЕ", "Образование"),
        ("ДОПОЛНИТЕЛЬНО", "Языки и условия"),
    ],
    "en": [
        ("PROFILE", "Profile"),
        ("CAREER", "Experience"),
        ("TOOLKIT", "Skills"),
        ("EDUCATION", "Education"),
        ("ADDITIONAL", "Languages and availability"),
    ],
    "zh": [
        ("个人简介", "关于我"),
        ("职业发展", "工作经历"),
        ("技术能力", "专业技能"),
        ("学习经历", "教育背景"),
        ("其他信息", "语言与求职意向"),
    ],
    "de": [
        ("PROFIL", "Über mich"),
        ("WERDEGANG", "Berufserfahrung"),
        ("TECHNOLOGIEN", "Fachkenntnisse"),
        ("AUSBILDUNG", "Studium und Weiterbildung"),
        ("WEITERE ANGABEN", "Sprachen und Verfügbarkeit"),
    ],
    "es": [
        ("PERFIL", "Sobre mí"),
        ("TRAYECTORIA", "Experiencia profesional"),
        ("HERRAMIENTAS", "Competencias técnicas"),
        ("FORMACIÓN", "Formación académica"),
        ("OTROS DATOS", "Idiomas y disponibilidad"),
    ],
}


def section(story: list, number: int, language: str, st: dict) -> None:
    label, heading = SECTIONS[language][number - 1]
    story.extend([
        Spacer(1, 9 if language in ("de", "es") else 14),
        Paragraph(f"{number:02d} / {markup(label)}", st["label"]),
        Paragraph(markup(heading), st["heading"]),
    ])


def job_story(job: dict, language: str, st: dict) -> list:
    heading = Table([[
        Paragraph(markup(local(job["company"], language)), st["subheading"]),
        Paragraph(markup(local(job["period"], language)), st["period"]),
    ]], colWidths=[334, 168])
    heading.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 0),
        ("TOPPADDING", (0, 0), (-1, -1), 0),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    block = [heading, Paragraph(markup(local(job["role"], language)), st["role"]), Paragraph(markup(local(job["intro"], language)), st["body"])]
    block += [Paragraph(markup(local(point, language)), st["bullet"], bulletText="•") for point in job["bullets"]]
    stack_label = "技术栈" if language == "zh" else "Стек" if language == "ru" else "Technologien" if language == "de" else "Tecnologías" if language == "es" else "Stack"
    block.append(Paragraph(f"<b>{stack_label}:</b> {markup(job['stack'])}", st["small"]))
    block.append(Spacer(1, 11))
    return block


def build(language: str) -> Path:
    register_fonts(language)
    DEST.mkdir(parents=True, exist_ok=True)
    target = DEST / f"ivan-bondarenko-{language}.pdf"
    doc = BaseDocTemplate(str(target), pagesize=A4, leftMargin=44, rightMargin=44, topMargin=0, bottomMargin=0,
                          title=f"{local(DATA['name'], language)} — CV", author=local(DATA["name"], language))
    first = Frame(44, 46, WIDTH - 88, 570, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    later = Frame(44, 46, WIDTH - 88, 718, leftPadding=0, rightPadding=0, topPadding=0, bottomPadding=0)
    doc.addPageTemplates([
        PageTemplate(id="First", frames=[first], onPage=lambda c, d: first_page(c, d, language)),
        PageTemplate(id="Later", frames=[later], onPage=lambda c, d: later_page(c, d, language)),
    ])
    st = styles()
    if language == 'zh':
        for style in st.values():
            style.wordWrap = 'CJK'
            style.leading *= 1.1
    st['bullet'].bulletFontName = 'NotoSans'
    if language in ("de", "es"):
        st["heading"].spaceAfter = 9
        st["body"].spaceAfter = 6
        st["small"].spaceAfter = 4
    story = [NextPageTemplate("Later")]
    section(story, 1, language, st)
    story.append(Paragraph(markup(local(DATA["summary"], language)), st["summary"]))
    section(story, 2, language, st)
    for job in DATA["experience"]:
        block = job_story(job, language, st)
        story.extend([KeepTogether(block)] if language in ("zh", "de", "es") else block)
    section(story, 3, language, st)
    rows = [[Paragraph(markup(local(group["label"], language)), st["skill_label"]), Paragraph(markup(local(group["items"], language)), st["body"])] for group in DATA["skills"]]
    table = Table(rows, colWidths=[152, 350], hAlign="LEFT")
    table.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LINEBELOW", (0, 0), (-1, -2), .5, RULE),
        ("LEFTPADDING", (0, 0), (-1, -1), 0),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 7),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.append(table)
    section(story, 4, language, st)
    for item in DATA["education"]:
        story.append(KeepTogether([
            Paragraph(f"<b>{item['year']} · {markup(local(item['institution'], language))}</b>", st["body"]),
            Paragraph(markup(local(item["detail"], language)), st["small"]),
        ]))
    section(story, 5, language, st)
    story.append(Paragraph(markup(" · ".join(local(item, language) for item in DATA["languages"])), st["body"]))
    story.append(Paragraph(markup(local(DATA["additional"], language)), st["small"]))
    doc.build(story)
    return target


if __name__ == "__main__":
    for lang in sys.argv[1:] or ("ru", "en", "de", "es"):
        print(build(lang))

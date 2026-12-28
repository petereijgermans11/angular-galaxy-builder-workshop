"""Generates exercises/NN - name/assignment.md and slides/NN - name.pptx (+ combined deck)."""
import re
import argparse
from difflib import SequenceMatcher
from copy import deepcopy
from pathlib import Path

from pptx import Presentation
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.util import Inches, Pt

import concepts
import deep_dives
import missions
import steps as main_track
import steps_advanced as adv_track

ROOT = Path(__file__).resolve().parents[2]
BG, PURPLE, CYAN = RGBColor(0x08, 0x0D, 0x1E), RGBColor(0x8B, 0x5C, 0xF6), RGBColor(0x22, 0xD3, 0xEE)
WHITE, MUTED, GREEN, PANEL = RGBColor(0xF1, 0xF5, 0xF9), RGBColor(0x94, 0xA3, 0xB8), RGBColor(0x4A, 0xDE, 0x80), RGBColor(0x14, 0x1B, 0x38)
MAX_CODE_LINES = 20
MAX_CODE_COLUMNS = 90
CFG = {}


def mission_for(step):
    return (missions.ADVANCED if CFG["flag"] else missions.MAIN)[step["n"]]


def reward_for(step):
    return (missions.ADVANCED_WOW if CFG["flag"] else missions.MAIN_WOW).get(step["n"])


def sol_dir(n):
    found = list(ROOT.glob(f"{CFG['solutions']}/{n:02d} - *"))
    return found[0] / "app" if found else None


def read(n, rel):
    d = sol_dir(n)
    p = d / rel if d else None
    return p.read_text().splitlines() if p and p.exists() else None


def code_window(n, rel):
    """Return the complete file with lines changed from the previous step marked."""
    now = read(n, rel)
    if now is None:
        raise FileNotFoundError(f"{CFG['solutions']}/{n:02d}: {rel}")
    previous = read(n - 1, rel) or []
    changed = set()
    for tag, _, _, start, end in SequenceMatcher(a=previous, b=now, autojunk=False).get_opcodes():
        if tag in ("insert", "replace"):
            changed.update(range(start, end))
    return [(line, i in changed and bool(line.strip())) for i, line in enumerate(now)]


def experiment_markdown(step):
    experiment = step["experiment"]
    return [
        "## First: reproduce the bug (before signals)", "",
        "Start with your step 10 code: keep `planets` as a plain array and "
        "do not add signals yet. This experiment assumes the workshop's default "
        "zoneless Angular configuration.", "",
        "Add this method inside the `App` class in `src/app/app.ts`:", "",
        "```ts", experiment["method"], "```", "",
        "Add this button in `src/app/app.html`, below the planet count:", "",
        "```html", experiment["button"], "```", "",
        "1. Open the browser's developer console and click **Discover a planet**.",
        "2. Wait 1.5 seconds without clicking anywhere in the app. "
        "The console shows that the array count increased, but the displayed count and cards stay unchanged.",
        "3. Click **View** on an existing card. Angular handles that event and the missing planet appears: "
        "the data changed earlier, but the view was not notified.",
        "4. Reload the page to reset the experiment. Now continue with the signal fix below.", "",
    ]


# ---------------- markdown ----------------
def md_for(step):
    n = step["n"]
    folder = f"{n:02d} - {step['name']}"
    title, problem, metaphor, question, answer, reward = mission_for(step)
    out = [f"# Mission {n}: {title}", "",
           f"**Repair:** {step['title']}", "",
           f"## Captain's briefing", "", problem, "",
           f"**Mission metaphor:** {metaphor}", "",
           f"**Concept:** {step['concept']} · **Time:** {step['minutes']} min", "",
           f"**Goal:** {step['goal']}", ""]
    if "experiment" in step:
        out += experiment_markdown(step)
    out += ["## Why", "", step["why"], ""]
    detail = deep_dives.MAIN.get(n) if not CFG["flag"] else None
    if detail:
        out += [f"## {detail['title']}", ""]
        for paragraph in detail["paragraphs"]:
            out += [paragraph, ""]
        links = deep_dives.REFERENCES.get(n, [])
        if links:
            out += ["Further reading: " + " · ".join(f"[{label}]({url})" for label, url in links), ""]
    out += ["## Level 1 - Follow along", ""]
    out += [f"{i}. {s}" for i, s in enumerate(step["follow"], 1)]
    out += ["", "Code (added or changed lines are what matters):", ""]
    for rel in step["files"]:
        lang = "ts" if rel.endswith(".ts") else "html"
        win = code_window(n, rel)
        out += [f"`{rel}`", "", f"```{lang}"] + [l for l, _ in win] + ["```", ""]
    if step.get("verify"):
        out += ["## Test the repair", ""]
        out += [f"{i}. {instruction}" for i, instruction in enumerate(step["verify"], 1)]
        out += [""]
    if detail:
        out += ["## Check your understanding", ""]
        out += [f"- {check}" for check in detail["checks"]]
        out += [""]
    out += ["## Level 2 - Try it yourself", "", step["try_"], "",
            "## Level 3 - Challenge", "", step["challenge"], "",
            "## Common mistakes", ""]
    out += [f"- {m}" for m in step["mistakes"]]
    out += ["", "## Mission result", "", reward, ""]
    if reward_for(step):
        out += [f"**Wow moment:** {reward_for(step)}", ""]
    out += ["## Predict and verify", "", question, "",
            "<details><summary>Reveal after you try it</summary>", "", answer, "", "</details>"]
    if CFG["flag"] and n == 4:
        out += ["", "**Mission reward:** [Bring your galaxy to life](../orbit-reward.md) "
                "(optional, about 15 minutes)."]
    if not CFG["flag"] and n == 11:
        out += ["", "**Mission reward:** [Light up the radar](../extra/radar-reward.md) "
                "(optional, about 5 minutes)."]
    if not CFG["flag"] and n == 12:
        out += ["", "**Mission reward:** [Power up the station](../extra/energy-reward.md) "
                "(optional, about 10 minutes)."]
    if not CFG["flag"] and n == 14:
        out += ["", "**Mission reward:** [Activate holographic displays](../extra/hologram-reward.md) "
                "(optional, about 5 minutes)."]
    if not CFG["flag"] and n == 21:
        out += ["", "**Mission reward:** [Launch the deep-space radar](../extra/probe-reward.md) "
                "(optional, about 5 minutes)."]
    out += ["", "## Stuck?", "",
            f"```bash\n./scripts/use-solution.sh {CFG['flag']}{n:02d}\n```", "",
            f"Reference solution: `{CFG['solutions']}/{folder}/`. Slides: `{CFG['slides']}/{folder}.pptx`.", ""]
    return "\n".join(out), folder


# ---------------- pptx ----------------
def new_prs():
    prs = Presentation()
    prs.slide_width, prs.slide_height = Inches(13.333), Inches(7.5)
    return prs


def base(prs, kicker, title, notes=None):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = BG
    bar = s.shapes.add_shape(1, 0, 0, Inches(0.18), prs.slide_height)
    bar.fill.solid(); bar.fill.fore_color.rgb = PURPLE; bar.line.fill.background()
    text(s, kicker.upper(), 0.6, 0.35, 12, 0.4, 14, CYAN, bold=True)
    text(s, title, 0.6, 0.75, 12, 0.9, 34, WHITE, bold=True)
    if notes:
        s.notes_slide.notes_text_frame.text = notes
    return s


def text(s, t, x, y, w, h, size, color=WHITE, bold=False, font=None):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]
    r = p.add_run(); r.text = t
    r.font.size, r.font.bold, r.font.color.rgb = Pt(size), bold, color
    if font: r.font.name = font
    return tb


def bullets(s, items, x, y, w, size=20, color=WHITE, numbered=False):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(5))
    tf = tb.text_frame; tf.word_wrap = True
    for i, it in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(10)
        prefix = f"{i + 1}.  " if numbered else "•  "
        for j, part in enumerate(re.split(r"(`[^`]+`)", prefix + it)):
            if not part: continue
            r = p.add_run()
            code = part.startswith("`")
            r.text = part.strip("`") if code else part
            r.font.size = Pt(size - 2 if code else size)
            r.font.color.rgb = CYAN if code else color
            if code: r.font.name = "Courier New"
    return tb


def diagram_box(s, label, x, y, w, h):
    box = s.shapes.add_shape(1, Inches(x), Inches(y), Inches(w), Inches(h))
    box.fill.solid(); box.fill.fore_color.rgb = PANEL
    box.line.color.rgb = PURPLE
    tf = box.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE
    tf.margin_left = tf.margin_right = Inches(0.08)
    p = tf.paragraphs[0]
    p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = label
    r.font.size, r.font.bold, r.font.color.rgb = Pt(15), True, WHITE


def vertical_mission_flow(s, nodes, upstream=False, x=0.65, y=4.8, width=4.1,
                          height=0.52, gap=0.2):
    arrow_type = MSO_SHAPE.UP_ARROW if upstream else MSO_SHAPE.DOWN_ARROW

    for i, node in enumerate(nodes):
        node_y = y + i * (height + gap)
        diagram_box(s, node, x, node_y, width, height)
        if i < len(nodes) - 1:
            arrow = s.shapes.add_shape(
                arrow_type,
                Inches(x + (width - 0.35) / 2),
                Inches(node_y + height),
                Inches(0.35),
                Inches(gap),
            )
            arrow.fill.solid()
            arrow.fill.fore_color.rgb = CYAN
            arrow.line.fill.background()


def copy_editable_slide(prs, original):
    s = prs.slides.add_slide(prs.slide_layouts[6])
    s.background.fill.solid()
    s.background.fill.fore_color.rgb = original.background.fill.fore_color.rgb
    for shape in original.shapes:
        s.shapes._spTree.insert_element_before(deepcopy(shape.element), "p:extLst")
    if original.has_notes_slide:
        s.notes_slide.notes_text_frame.text = original.notes_slide.notes_text_frame.text
    return s


def concept_slide(prs, step):
    n = step["n"]
    entry = (concepts.ADVANCED if CFG["flag"] else concepts.MAIN)[n]
    if entry is None:
        # Preserve the existing hand-authored comparison as an editable slide.
        original = Presentation(ROOT / "slides/build/property-binding-concept.pptx").slides[0]
        copy_editable_slide(prs, original)
        return

    what, why, diagram_title, nodes, takeaway = entry
    s = base(prs, f"Step {n} · concept", step["title"], f"WHAT: {what}\nWHY: {why}\n{takeaway}")
    text(s, "WHAT IS IT?", 0.65, 1.85, 5, 0.4, 15, CYAN, bold=True)
    text(s, what, 0.65, 2.25, 4.65, 1.3, 21, WHITE)
    text(s, "WHY USE IT?", 0.65, 4.0, 5, 0.4, 15, CYAN, bold=True)
    text(s, why, 0.65, 4.4, 4.65, 1.5, 21, WHITE)
    text(s, diagram_title.upper(), 5.65, 1.85, 7, 0.4, 15, CYAN, bold=True)

    if not CFG["flag"] and n in (14, 15):
        vertical_mission_flow(s, nodes, upstream=n == 15, x=6.9, y=2.4,
                              width=4.3, height=0.7, gap=0.32)
    elif not CFG["flag"] and n == 16:
        diagram_box(s, nodes[0], 8.0, 2.35, 2.0, 0.65)
        diagram_box(s, nodes[1], 8.0, 3.5, 2.0, 0.65)
        diagram_box(s, nodes[2], 6.25, 4.8, 2.3, 0.7)
        diagram_box(s, nodes[3], 9.45, 4.8, 2.3, 0.7)
        text(s, "↓", 8.75, 2.97, 0.5, 0.5, 24, CYAN)
        text(s, "↙         ↘", 7.65, 4.15, 3.0, 0.5, 24, CYAN)
    else:
        for i, node in enumerate(nodes):
            x = 5.65 + i * 2.35
            diagram_box(s, node, x, 3.0, 1.9, 1.35)
            if i < len(nodes) - 1:
                arrow = text(s, "→", x + 1.94, 3.38, 0.4, 0.45, 20, CYAN, bold=True)
                arrow.text_frame.margin_left = arrow.text_frame.margin_right = 0
    text(s, takeaway, 5.65, 5.85, 6.85, 0.95, 17, MUTED)


def code_slide(prs, step, rel, notes):
    lines = []
    for line, new in code_window(step["n"], rel):
        chunks = [line[i:i + MAX_CODE_COLUMNS] for i in range(0, len(line), MAX_CODE_COLUMNS)]
        lines.extend((chunk, new) for chunk in (chunks or [""]))

    pages = max(1, (len(lines) + MAX_CODE_LINES - 1) // MAX_CODE_LINES)
    for page in range(pages):
        s = base(prs, f"Step {step['n']} · code · page {page + 1}/{pages}",
                 rel.rsplit("/", 1)[-1], notes + "\nFile: " + rel)
        text(s, rel, 0.8, 1.55, 11.7, 0.25, 12, MUTED, font="Courier New")
        panel = s.shapes.add_shape(1, Inches(0.6), Inches(1.85), Inches(12.1), Inches(5.05))
        panel.fill.solid(); panel.fill.fore_color.rgb = PANEL; panel.line.fill.background()
        tb = s.shapes.add_textbox(Inches(0.8), Inches(1.95), Inches(11.7), Inches(4.85))
        tf = tb.text_frame
        tf.word_wrap = False
        tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
        for i, (line, new) in enumerate(lines[page * MAX_CODE_LINES:(page + 1) * MAX_CODE_LINES]):
            p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
            p.space_before = p.space_after = Pt(0)
            p.line_spacing = 1.0
            r = p.add_run()
            r.text = line
            r.font.name, r.font.size = "Courier New", Pt(13)
            r.font.color.rgb = GREEN if new else MUTED
        text(s, "green = new · long lines wrap · full code in assignment",
             0.8, 7.0, 11.7, 0.35, 11, MUTED)


def deep_dive_slide(prs, step):
    n = step["n"]
    detail = deep_dives.MAIN.get(n) if not CFG["flag"] else None
    if detail:
        s = base(prs, f"Step {n} · deeper dive", detail["title"],
                 "\n\n".join(detail["paragraphs"]))
        bullets(s, detail["slide"], 0.6, 1.9, 12, 22)


def readonly_signal_slide(prs):
    s = base(prs, "Step 19 · state ownership", "Why hide the writable signal?",
             "A public WritableSignal lets callers bypass service methods and their rules. "
             "asReadonly prevents set/update through the exposed signal, but does not "
             "freeze the array or its elements.")
    text(s, "PUBLIC WRITABLE SIGNAL", 0.65, 1.9, 12, 0.4, 15, CYAN, bold=True)
    text(s, "galaxy.planets.set([]);  // Any component can clear the list",
         0.65, 2.3, 12, 0.5, 17, WHITE, font="Courier New")
    text(s, "This bypasses service methods and their rules, such as assigning IDs.",
         0.65, 2.85, 12, 0.65, 19, WHITE)
    text(s, "PRIVATE WRITABLE + PUBLIC READONLY", 0.65, 3.65, 12, 0.4, 15, CYAN, bold=True)
    text(s, "private readonly _planets = signal<Planet[]>([]);\n"
            "readonly planets = this._planets.asReadonly();",
         0.65, 4.1, 12, 0.8, 17, GREEN, font="Courier New")
    text(s, "Read: galaxy.planets()    Change: galaxy.addPlanet(newPlanet)",
         0.65, 5.1, 12, 0.5, 17, WHITE, font="Courier New")
    text(s, "No .set() or .update() on planets. asReadonly() does not freeze "
            "the returned array or objects: do not mutate them.",
         0.65, 5.9, 12, 0.9, 17, MUTED)


def briefing_slide(prs, step):
    title, problem, metaphor, _, _, _ = mission_for(step)
    s = base(prs, f"Step {step['n']} · mission briefing", title,
             f"Captain's problem: {problem}\nMetaphor: {metaphor}\n"
             f"Technical topic: {step['title']}")
    text(s, "CAPTAIN, WE HAVE A PROBLEM", 0.65, 1.9, 12, 0.4, 15, CYAN, bold=True)
    text(s, problem, 0.65, 2.4, 11.8, 1.15, 27, WHITE)
    text(s, "MISSION MAP", 0.65, 4.0, 5, 0.4, 15, CYAN, bold=True)
    nodes = metaphor.split(" → ")
    if not CFG["flag"] and step["n"] == 14:
        nodes = ["App owns the planet", "[planet] binding", "PlanetCard: planet()"]
        text(s, "DOWNSTREAM · DATA FLOW", 0.65, 4.35, 5, 0.4, 13, CYAN, bold=True)
        vertical_mission_flow(s, nodes)
        return s
    if not CFG["flag"] and step["n"] == 15:
        nodes = ["App handles select/remove", "output() emits $event", "PlanetCard action"]
        text(s, "UPSTREAM · EVENT FLOW", 0.65, 4.35, 5, 0.4, 13, CYAN, bold=True)
        vertical_mission_flow(s, nodes, upstream=True)
        return s
    for i, node in enumerate(nodes):
        x = 0.7 + i * 4.1
        diagram_box(s, node, x, 4.55, 3.35, 0.9)
        if i < len(nodes) - 1:
            text(s, "→", x + 3.45, 4.7, 0.55, 0.5, 22, CYAN, bold=True)


def prediction_slide(prs, step):
    _, _, _, question, answer, reward = mission_for(step)
    s = base(prs, f"Step {step['n']} · predict", "Captain, predict!",
             f"Ask before showing the answer. Verify in the app.\nAnswer: {answer}")
    text(s, question, 0.65, 2.1, 11.8, 1.6, 28, WHITE, bold=True)
    text(s, "VERIFY THE REPAIR", 0.65, 4.5, 6, 0.4, 15, CYAN, bold=True)
    text(s, reward_for(step) or reward, 0.65, 5.0, 11.6, 1.1, 22, GREEN)
    if not CFG["flag"] and step["n"] == 11:
        text(s, "Bonus: exercises/extra/radar-reward.md", 0.65, 6.35, 11.5, 0.5, 16, MUTED)


def orbit_reward_slide(prs):
    s = base(prs, "Mission reward · optional · 15 min", "Your galaxy comes to life",
             "After advanced step 4, follow exercises-advanced/orbit-reward.md. "
             "The bonus is optional and is not included in the numbered snapshots.")
    text(s, "CAPTAIN, LAUNCH THE ORBIT DISPLAY", 0.65, 1.9, 11, 0.45, 16, CYAN, bold=True)
    text(s, "Your planets orbit a sun. Select one to jump to its page.",
         0.65, 2.45, 11.6, 1.0, 25, WHITE)
    for i, node in enumerate(["Galaxy signal", "Orbit display", "Planet page"]):
        diagram_box(s, node, 0.7 + i * 4.1, 4.1, 3.35, 0.9)
        if i < 2:
            text(s, "→", 4.15 + i * 4.1, 4.25, 0.55, 0.5, 22, CYAN, bold=True)
    text(s, "Predict: what happens when you create another planet?", 0.65, 5.7, 11.8, 0.6, 20, GREEN)
    text(s, "Follow exercises-advanced/orbit-reward.md", 0.65, 6.5, 11.8, 0.5, 16, MUTED)


def energy_reward_slide(prs):
    s = base(prs, "Main step 12 · optional reward · 10 min", "Power up the station",
             "Follow exercises/extra/energy-reward.md. The initial average is 78.75%; "
             "removing Earth lowers it to 215/3. An empty galaxy yields zero. "
             "Signals update the value; CSS animates the width. This bonus is not in snapshots.")
    text(s, "CAPTAIN, LIGHT UP THE REACTOR", 0.65, 1.9, 11.8, 0.45, 16, CYAN, bold=True)
    text(s, "Turn your computed statistics into a glowing energy gauge.",
         0.65, 2.5, 11.8, 0.9, 25, WHITE)
    for i, node in enumerate(["Planet signal", "Computed average", "Animated gauge"]):
        diagram_box(s, node, 0.7 + i * 4.1, 3.9, 3.35, 0.9)
        if i < 2:
            text(s, "→", 4.15 + i * 4.1, 4.05, 0.55, 0.5, 22, CYAN, bold=True)
    text(s, "Predict: remove Earth. Does the gauge grow or shrink?",
         0.65, 5.35, 11.8, 0.9, 23, GREEN)
    text(s, "Follow exercises/extra/energy-reward.md", 0.65, 6.5, 11.8, 0.5, 16, MUTED)


def hologram_reward_slide(prs):
    s = base(prs, "Main step 14 · optional reward · 5 min", "Activate holographic displays",
             "Follow exercises/extra/hologram-reward.md. CSS adds gradients, scan lines, "
             "a neon border and a light sweep. Keyboard focus activates the effect too. "
             "Reduced-motion mode keeps the static design. Planet data does not change.")
    text(s, "CAPTAIN, YOUR SCANNER IS NOW A HOLOGRAM", 0.65, 1.9, 11.8, 0.45, 16, CYAN, bold=True)
    text(s, "Neon borders, glowing planets and a light sweep across tilted cards.",
         0.65, 2.5, 11.8, 0.9, 25, WHITE)
    for i, node in enumerate(["PlanetCard", "CSS layers", "Hologram"]):
        diagram_box(s, node, 0.7 + i * 4.1, 3.9, 3.35, 0.9)
        if i < 2:
            text(s, "→", 4.15 + i * 4.1, 4.05, 0.55, 0.5, 22, CYAN, bold=True)
    text(s, "Predict: does hovering change the planet data?",
         0.65, 5.35, 11.8, 0.9, 23, GREEN)
    text(s, "Follow exercises/extra/hologram-reward.md", 0.65, 6.5, 11.8, 0.5, 16, MUTED)


def probe_reward_slide(prs):
    s = base(prs, "Main step 21 · optional reward · 5 min", "Launch the deep-space radar",
             "Follow exercises/extra/probe-reward.md. RxJS finalize updates scanning; "
             "Angular removes the active class and CSS stops rotating. The contact is decorative.")
    text(s, "CAPTAIN, TRACK THE SPACE PROBE", 0.65, 1.9, 11.8, 0.45, 16, CYAN, bold=True)
    text(s, "Neon rings, a rotating scan beam and a glowing contact after discovery.",
         0.65, 2.5, 11.8, 0.9, 25, WHITE)
    for i, node in enumerate(["RxJS scan", "scanning() signal", "CSS radar"]):
        diagram_box(s, node, 0.7 + i * 4.1, 3.9, 3.35, 0.9)
        if i < 2:
            text(s, "→", 4.15 + i * 4.1, 4.05, 0.55, 0.5, 22, CYAN, bold=True)
    text(s, "Predict: what stops the scan beam when a planet arrives?",
         0.65, 5.35, 11.8, 0.9, 23, GREEN)
    text(s, "Follow exercises/extra/probe-reward.md", 0.65, 6.5, 11.8, 0.5, 16, MUTED)


def experiment_slides(prs, step):
    experiment = step["experiment"]
    s = base(prs, "Step 11 · experiment · before signals", "First: create the bug",
             "Start from step 10 in the default zoneless configuration. Keep the plain array.")
    text(s, "Keep planets as a plain array. Add this method to App:", 0.65, 1.8, 12, 0.5, 19, WHITE)
    code = text(s, experiment["method"], 0.8, 2.4, 11.8, 4.5, 18, GREEN, font="Courier New")
    code.text_frame.word_wrap = False

    s = base(prs, "Step 11 · experiment · before signals", "See the bug happen",
             "The template event notifies Angular before the timer completes. "
             "The later plain mutation does not itself notify zoneless Angular.")
    text(s, "Add this button below the count in app.html:", 0.65, 1.8, 12, 0.5, 19, WHITE)
    text(s, experiment["button"], 0.65, 2.3, 12, 0.55, 16, GREEN, font="Courier New")
    bullets(s, [
        "Open the browser console; click Discover and wait 1.5 seconds.",
        "Console: count increased. Screen: no new card or count.",
        "Click View on an existing card: the missing planet appears.",
        "Reload. Next: use signals and repeat without another click.",
    ], 0.65, 3.2, 12, 20)


def add_step(prs, step):
    n = step["n"]
    briefing_slide(prs, step)
    if not CFG["flag"] and n in (1, 16):
        template = "starting-project.pptx" if n == 1 else "container-components.pptx"
        original = Presentation(ROOT / "slides/build" / template)
        included_files = set()
        template_slides = list(original.slides)
        code_indices = [i for i, slide in enumerate(template_slides)
                        if any(shape.has_text_frame and shape.text == f"STEP {n} · CODE"
                               for shape in slide.shapes)]
        if not code_indices:
            raise ValueError(f"No code slides in {template}")
        for i, slide in enumerate(template_slides):
            texts = [shape.text for shape in slide.shapes if shape.has_text_frame]
            if f"STEP {n} · CODE" in texts:
                rel = next((name for name in step["files"] if name in texts), None)
                if rel is None:
                    raise ValueError(f"Unknown code slide in {template}: {texts}")
                code_slide(prs, step, rel, f"Type this live. {step['why']}")
                included_files.add(rel)
                if i == code_indices[-1]:
                    for missing in step["files"]:
                        if missing not in included_files:
                            code_slide(prs, step, missing, f"Type this live. {step['why']}")
                            included_files.add(missing)
            elif n == 16 and f"STEP {n} · LEVEL 1" in texts:
                s = base(prs, f"Step {n} · level 1", "Follow along",
                         f"Walk through slowly. WHY: {step['why']}")
                bullets(s, step["follow"], 0.6, 1.9, 12, 22, numbered=True)
            else:
                copy_editable_slide(prs, slide)
            if i == 2:
                deep_dive_slide(prs, step)
        prediction_slide(prs, step)
        return

    s = base(prs, f"Step {n} · {step['minutes']} min · {step['concept']}", step["title"],
             f"WHY: {step['why']}")
    text(s, "Goal", 0.6, 2.0, 5, 0.4, 16, CYAN, bold=True)
    text(s, step["goal"], 0.6, 2.4, 12, 1.0, 26, WHITE)
    text(s, "Why do we do this?", 0.6, 3.9, 5, 0.4, 16, CYAN, bold=True)
    text(s, step["why"], 0.6, 4.3, 12, 2.4, 20, MUTED)

    if "experiment" in step:
        experiment_slides(prs, step)
    concept_slide(prs, step)

    s = base(prs, f"Step {n} · level 1", "Follow along", f"Walk through slowly. WHY: {step['why']}")
    bullets(s, step["follow"], 0.6, 1.9, 12, 22, numbered=True)

    deep_dive_slide(prs, step)

    if not CFG["flag"] and n == 19:
        readonly_signal_slide(prs)

    for rel in step["files"]:
        code_slide(prs, step, rel, f"Type this live. Explain why before you type. {step['why']}")

    if step.get("verify"):
        s = base(prs, f"Step {n} · verify", "Test the repair")
        bullets(s, step["verify"], 0.6, 1.9, 12, 22, numbered=True)

    s = base(prs, f"Step {n} · level 2", "Try it yourself", "Give participants 3-5 minutes. Walk around.")
    text(s, step["try_"].replace("`", ""), 0.6, 2.2, 12, 3, 28, WHITE)
    s = base(prs, f"Step {n} · level 3", "Challenge", "For fast finishers. Do not wait for everyone.")
    text(s, step["challenge"].replace("`", ""), 0.6, 2.2, 12, 3, 28, WHITE)

    s = base(prs, f"Step {n} · watch out", "Common mistakes & fallback")
    bullets(s, step["mistakes"], 0.6, 1.9, 12, 22)
    text(s, f"Stuck?  ./scripts/use-solution.sh {CFG['flag']}{n:02d}", 0.6, 5.8, 12, 0.6, 24, CYAN, font="Courier New")
    prediction_slide(prs, step)
    if not CFG["flag"] and n == 12:
        energy_reward_slide(prs)
    if not CFG["flag"] and n == 14:
        hologram_reward_slide(prs)
    if not CFG["flag"] and n == 21:
        probe_reward_slide(prs)
    if CFG["flag"] and n == 4:
        orbit_reward_slide(prs)


def intro_deck(prs, INTRO, STEPS):
    s = base(prs, "Workshop", INTRO["title"], "Welcome. Explain the three levels and the schedule.")
    text(s, "Captain, repair your station one system at a time.", 0.6, 2.2, 12, 1, 26, MUTED)
    if CFG["flag"]:
        text(s, "./scripts/use-solution.sh --advanced 00", 0.6, 4.1, 12, 0.7, 24, CYAN,
             font="Courier New")
        text(s, "Use the restore script, not the old advanced-* tags.", 0.6, 5.2, 12, 0.7,
             20, MUTED)
    s = base(prs, "How it works", "Three levels per assignment")
    y = 2.0
    for name, desc in INTRO["levels"]:
        text(s, name, 0.6, y, 4, 0.6, 26, CYAN, bold=True)
        text(s, desc, 4.8, y + 0.05, 8, 0.8, 20, WHITE)
        y += 1.3
    s = base(prs, "Roadmap", f"{len(STEPS)} small steps")
    rows = [f"{st['n']:>2}. {mission_for(st)[0]}" for st in STEPS]
    half = (len(rows) + 1) // 2
    bullets(s, rows[:half], 0.6, 1.8, 6, 16)
    bullets(s, rows[half:], 6.9, 1.8, 6, 16)


def build_track(track, solutions, exercises, slides, flag, combined_name):
    CFG.update(solutions=solutions, slides=slides, flag=flag)
    (ROOT / slides).mkdir(exist_ok=True)
    (ROOT / exercises).mkdir(exist_ok=True)
    combined = new_prs(); intro_deck(combined, track.INTRO, track.STEPS)
    for step in track.STEPS:
        md, folder = md_for(step)
        d = ROOT / exercises / folder
        d.mkdir(parents=True, exist_ok=True)
        for old in d.glob("assignment[0-9]*.md"):
            old.unlink()
        (d / "assignment.md").write_text(md)
        prs = new_prs(); add_step(prs, step)
        prs.save(ROOT / slides / f"{folder}.pptx")
        add_step(combined, step)
    combined.save(ROOT / slides / combined_name)
    print("generated", len(track.STEPS), "steps in", exercises)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--advanced", action="store_true", help="Only rebuild the advanced track")
    args = parser.parse_args()
    if not args.advanced:
        build_track(main_track, "solutions", "exercises", "slides", "", "00 - galaxy-builder-complete.pptx")
    build_track(adv_track, "solutions-advanced", "exercises-advanced", "slides-advanced", "--advanced ",
                "00 - galaxy-builder-advanced-complete.pptx")


if __name__ == "__main__":
    main()

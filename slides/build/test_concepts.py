import unittest

from pptx import Presentation

import build
import concepts
import deep_dives
import missions


class ConceptSlidesTest(unittest.TestCase):
    def test_main_step_21_has_probe_reward(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[20]
        markdown, _ = build.md_for(step)
        self.assertIn("../extra/probe-reward.md", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        self.assertTrue(any(any(sh.has_text_frame and sh.text == "Launch the deep-space radar"
                               for sh in s.shapes) for s in prs.slides))

    def test_main_step_14_has_hologram_reward(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[13]
        markdown, _ = build.md_for(step)
        self.assertIn("../extra/hologram-reward.md", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        slides = [s for s in prs.slides if any(sh.has_text_frame and
                  sh.text == "Activate holographic displays" for sh in s.shapes)]
        self.assertEqual(len(slides), 1)
        for shape in slides[0].shapes:
            self.assertLessEqual(shape.left + shape.width, prs.slide_width)
            self.assertLessEqual(shape.top + shape.height, prs.slide_height)
        css = (build.ROOT / "examples/hologram/hologram.scss").read_text()
        self.assertIn("prefers-reduced-motion: no-preference", css)
        self.assertIn(":focus-visible", css)
        self.assertIn("pointer-events: none", css)
        self.assertIn(".planet-card.hologram.life", css)

    def test_main_step_12_has_energy_reward(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[11]
        markdown, _ = build.md_for(step)
        self.assertIn("../extra/energy-reward.md", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        titles = [sh.text for s in prs.slides for sh in s.shapes if sh.has_text_frame]
        self.assertIn("Power up the station", titles)
        self.assertIn("Follow exercises/extra/energy-reward.md", titles)
        build.CFG.update(solutions="solutions-advanced", slides="slides-advanced", flag="--advanced ")
        markdown, _ = build.md_for(build.adv_track.STEPS[0])
        self.assertNotIn("energy-reward.md", markdown)

    def test_every_step_has_one_concept_before_follow_along(self):
        tracks = (
            (build.main_track, concepts.MAIN, "solutions", ""),
            (build.adv_track, concepts.ADVANCED, "solutions-advanced", "--advanced "),
        )
        for track, explanations, solutions, flag in tracks:
            self.assertEqual(set(explanations), {step["n"] for step in track.STEPS})
            build.CFG.update(solutions=solutions, flag=flag)
            for step in track.STEPS:
                with self.subTest(track=solutions, step=step["n"]):
                    prs = build.new_prs()
                    build.add_step(prs, step)
                    slides = [
                        [shape.text for shape in slide.shapes if shape.has_text_frame]
                        for slide in prs.slides
                    ]
                    self.assertTrue(any(" · MISSION BRIEFING" in text for text in slides[0]))
                    self.assertTrue(any(" · CONCEPT" in text for text in slides[2]))
                    self.assertIn("Follow along", slides[3])
                    self.assertEqual(
                        sum(any(" · CONCEPT" in text for text in slide) for slide in slides),
                        1,
                    )
                    if explanations[step["n"]] is not None:
                        self.assertIn("WHAT IS IT?", slides[2])
                        self.assertIn("WHY USE IT?", slides[2])
                    for shape in prs.slides[2].shapes:
                        self.assertGreaterEqual(shape.left, 0)
                        self.assertGreaterEqual(shape.top, 0)
                        self.assertLessEqual(shape.left + shape.width, prs.slide_width)
                        self.assertLessEqual(shape.top + shape.height, prs.slide_height)

    def test_property_binding_template_keeps_existing_comparison(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.concept_slide(prs, build.main_track.STEPS[4])
        template = Presentation(build.ROOT / "slides/build/property-binding-concept.pptx")
        for actual, expected in zip(prs.slides[0].shapes, template.slides[0].shapes, strict=True):
            self.assertEqual(actual.element.xml, expected.element.xml)

    def test_deep_dives_appear_in_assignments_and_slides(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        for number, detail in deep_dives.MAIN.items():
            with self.subTest(step=number):
                step = next(step for step in build.main_track.STEPS if step["n"] == number)
                markdown, _ = build.md_for(step)
                self.assertIn(f"## {detail['title']}", markdown)
                self.assertIn("## Check your understanding", markdown)
                for paragraph in detail["paragraphs"]:
                    self.assertIn(paragraph, markdown)
                for label, url in deep_dives.REFERENCES.get(number, []):
                    self.assertIn(f"[{label}]({url})", markdown)
                prs = build.new_prs()
                build.add_step(prs, step)
                texts = [
                    [shape.text for shape in slide.shapes if shape.has_text_frame]
                    for slide in prs.slides
                ]
                self.assertIn("Follow along", texts[3])
                self.assertIn(detail["title"], texts[4])

    def test_container_template_keeps_hand_edited_slides(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.add_step(prs, build.main_track.STEPS[15])
        template = Presentation(build.ROOT / "slides/build/container-components.pptx")
        actual_slides = list(prs.slides)
        del actual_slides[-1]
        del actual_slides[4]
        del actual_slides[0]
        for actual, expected in zip(actual_slides, template.slides, strict=True):
            for shape, original in zip(actual.shapes, expected.shapes, strict=True):
                self.assertEqual(shape.element.xml, original.element.xml)

    def test_starting_project_template_keeps_hand_edited_slides(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.add_step(prs, build.main_track.STEPS[0])
        template = Presentation(build.ROOT / "slides/build/starting-project.pptx")
        for actual, expected in zip(list(prs.slides)[1:-1], template.slides, strict=True):
            for shape, original in zip(actual.shapes, expected.shapes, strict=True):
                self.assertEqual(shape.element.xml, original.element.xml)

    def test_every_mission_has_briefing_prediction_and_reward(self):
        for track, data, flag in (
            (build.main_track, missions.MAIN, ""),
            (build.adv_track, missions.ADVANCED, "--advanced "),
        ):
            build.CFG.update(solutions="solutions-advanced" if flag else "solutions",
                             slides="slides-advanced" if flag else "slides", flag=flag)
            self.assertEqual(set(data), {step["n"] for step in track.STEPS})
            for step in track.STEPS:
                with self.subTest(track=flag, step=step["n"]):
                    title, problem, metaphor, question, answer, reward = data[step["n"]]
                    self.assertTrue(all((title, problem, metaphor, question, answer, reward)))
                    self.assertEqual(len(metaphor.split(" → ")), 3)
                    markdown, _ = build.md_for(step)
                    for expected in (title, problem, metaphor, question, answer, reward):
                        self.assertIn(expected, markdown)
                    prs = build.new_prs()
                    build.add_step(prs, step)
                    texts = [[sh.text for sh in slide.shapes if sh.has_text_frame]
                             for slide in prs.slides]
                    self.assertIn(title, texts[0])
                    predictions = [i for i, row in enumerate(texts) if question in row]
                    self.assertEqual(len(predictions), 1)
                    self.assertGreater(predictions[0], next(i for i, row in enumerate(texts)
                                                           if "Follow along" in row))
                    self.assertIn(answer, prs.slides[predictions[0]].notes_slide.notes_text_frame.text)
                    for slide in (prs.slides[0], prs.slides[predictions[0]]):
                        for shape in slide.shapes:
                            self.assertGreaterEqual(shape.left, 0)
                            self.assertGreaterEqual(shape.top, 0)
                            self.assertLessEqual(shape.left + shape.width, prs.slide_width)
                            self.assertLessEqual(shape.top + shape.height, prs.slide_height)

    def test_telescope_repair_keeps_http_resource(self):
        build.CFG.update(solutions="solutions-advanced", slides="slides-advanced", flag="--advanced ")
        step = build.adv_track.STEPS[0]
        self.assertEqual(step["minutes"], 15)
        markdown, _ = build.md_for(step)
        self.assertIn("## Test the repair", markdown)
        self.assertIn("found.reload()", markdown)
        self.assertNotIn("Replace httpResource", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        self.assertTrue(any(any(sh.has_text_frame and sh.text == "Test the repair"
                                for sh in slide.shapes) for slide in prs.slides))
        for folder in sorted((build.ROOT / "solutions-advanced").glob("0[1-8] - *")):
            with self.subTest(snapshot=folder.name):
                code = (folder / "app/features/import/import.ts").read_text()
                html = (folder / "app/features/import/import.html").read_text()
                interceptor = (folder / "app/core/http/telescope.interceptor.ts").read_text()
                self.assertIn("httpResource<NewPlanet[]>", code)
                self.assertNotIn("subscribe(", code)
                self.assertNotIn("takeUntilDestroyed", code)
                self.assertIn('found.reload()', html)
                self.assertIn("finalize(() => console.log", interceptor)


if __name__ == "__main__":
    unittest.main()

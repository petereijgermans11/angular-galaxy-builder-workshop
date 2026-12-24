import unittest

from pptx import Presentation

import build
import concepts
import deep_dives


class ConceptSlidesTest(unittest.TestCase):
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
                    self.assertTrue(any(" · CONCEPT" in text for text in slides[1]))
                    self.assertIn("Follow along", slides[2])
                    self.assertEqual(
                        sum(any(" · CONCEPT" in text for text in slide) for slide in slides),
                        1,
                    )
                    if explanations[step["n"]] is not None:
                        self.assertIn("WHAT IS IT?", slides[1])
                        self.assertIn("WHY USE IT?", slides[1])
                    for shape in prs.slides[1].shapes:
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
                self.assertIn("Follow along", texts[2])
                self.assertIn(detail["title"], texts[3])

    def test_container_template_keeps_hand_edited_slides(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.add_step(prs, build.main_track.STEPS[15])
        template = Presentation(build.ROOT / "slides/build/container-components.pptx")
        actual_slides = list(prs.slides)
        del actual_slides[3]
        for actual, expected in zip(actual_slides, template.slides, strict=True):
            for shape, original in zip(actual.shapes, expected.shapes, strict=True):
                self.assertEqual(shape.element.xml, original.element.xml)


if __name__ == "__main__":
    unittest.main()

import unittest

from pptx import Presentation
from pptx.enum.shapes import MSO_SHAPE

import build
import concepts
import deep_dives
import missions


class ConceptSlidesTest(unittest.TestCase):
    def test_route_parameters_include_router_configuration_and_card_link(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[22]
        required = ("app.routes.ts", "app.config.ts",
                    "features/planets/planet-page/planet-page.ts",
                    "features/planets/planet-page/planet-page.html",
                    "features/planets/planet-card/planet-card.ts",
                    "features/planets/planet-card/planet-card.html")
        for path in required:
            self.assertIn(path, step["files"])
        markdown, _ = build.md_for(step)
        for code in ("path: 'planets/:id'", "provideRouter(routes, withComponentInputBinding())",
                     "imports: [RouterLink]", '[routerLink]="[\'/planets\', planet().id]"'):
            self.assertIn(code, markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        texts = [shape.text for slide in prs.slides for shape in slide.shapes if shape.has_text_frame]
        for path in required:
            self.assertIn(path, texts)

    def test_routing_includes_app_router_imports(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[19]
        self.assertIn("app.ts", step["files"])
        markdown, _ = build.md_for(step)
        expected = "imports: [RouterOutlet, RouterLink, RouterLinkActive]"
        self.assertIn(expected, markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        self.assertTrue(any(
            any(sh.has_text_frame and sh.text == "app.ts" for sh in slide.shapes)
            and any(sh.has_text_frame and expected in sh.text for sh in slide.shapes)
            for slide in prs.slides
        ))

    def test_service_explains_writable_signal_encapsulation(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[18]
        markdown, _ = build.md_for(step)
        for expected in ("galaxy.planets.set([])", "asReadonly()", "unique id",
                         "not deep immutability"):
            self.assertIn(expected, markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        slide = next(s for s in prs.slides if any(
            sh.has_text_frame and sh.text == "Why hide the writable signal?" for sh in s.shapes))
        text = "\n".join(sh.text for sh in slide.shapes if sh.has_text_frame)
        for expected in ("galaxy.planets.set([])", "asReadonly()", "addPlanet", "does not freeze"):
            self.assertIn(expected, text)
        for shape in slide.shapes:
            self.assertLessEqual(shape.left + shape.width, prs.slide_width)
            self.assertLessEqual(shape.top + shape.height, prs.slide_height)

    def test_step_16_includes_detail_and_parent_template(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[15]
        required = ("features/planets/planets.html",
                    "features/planets/planet-detail/planet-detail.ts",
                    "features/planets/planet-detail/planet-detail.html")
        for path in required:
            self.assertIn(path, step["files"])
        markdown, _ = build.md_for(step)
        self.assertIn('<app-planet-detail [planet]="planet" />', markdown)
        self.assertIn("readonly planet = input.required<Planet>();", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        texts = [shape.text for slide in prs.slides for shape in slide.shapes
                 if shape.has_text_frame]
        for path in required:
            self.assertIn(path, texts)
        self.assertTrue(any("Import PlanetDetail" in text for text in texts))

    def test_signals_experiment_precedes_explanation_and_fix(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[10]
        markdown, _ = build.md_for(step)
        self.assertLess(markdown.index("## First: reproduce the bug"), markdown.index("## Why"))
        self.assertLess(markdown.index("console shows"), markdown.index("## Level 1"))
        self.assertIn(step["experiment"]["method"], markdown)
        self.assertIn(step["experiment"]["button"], markdown)
        self.assertIn("core/planet-generator.ts", markdown)
        prs = build.new_prs()
        build.add_step(prs, step)
        slides = [[sh.text for sh in slide.shapes if sh.has_text_frame] for slide in prs.slides]
        index = lambda title: next(i for i, texts in enumerate(slides) if title in texts)
        self.assertLess(index("First: create the bug"), index("See the bug happen"))
        self.assertLess(index("See the bug happen"), index("Follow along"))
        self.assertLess(index("See the bug happen"), index("STEP 11 · CONCEPT"))
        self.assertIn(step["experiment"]["method"], slides[index("First: create the bug")])
        self.assertIn(step["experiment"]["button"], slides[index("See the bug happen")])

    def test_step_8_explains_runtime_validation(self):
        build.CFG.update(solutions="solutions", slides="slides", flag="")
        step = build.main_track.STEPS[7]
        markdown, _ = build.md_for(step)
        prs = build.new_prs()
        build.add_step(prs, step)
        deep_dive = next(slide for slide in prs.slides if any(
            shape.has_text_frame and shape.text == deep_dives.MAIN[8]["title"]
            for shape in slide.shapes))
        slide_text = "\n".join(shape.text for shape in deep_dive.shapes if shape.has_text_frame)
        for expected in ("JSON.parse()", "Zod", "Ajv", "runtime", "Angular"):
            self.assertIn(expected, markdown)
            self.assertIn(expected, slide_text)

    def test_code_examples_fit_and_include_every_line_in_both_tracks(self):
        for track, solutions, flag in (
            (build.main_track, "solutions", ""),
            (build.adv_track, "solutions-advanced", "--advanced "),
        ):
            build.CFG.update(solutions=solutions, slides="slides", flag=flag)
            for step in track.STEPS:
                prs = build.new_prs()
                build.add_step(prs, step)
                markdown, _ = build.md_for(step)
                for rel in step["files"]:
                    with self.subTest(track=solutions, step=step["n"], file=rel):
                        source = build.read(step["n"], rel)
                        self.assertIsNotNone(source)
                        lang = "ts" if rel.endswith(".ts") else "html"
                        self.assertIn(f"`{rel}`\n\n```{lang}\n" +
                                      "\n".join(source) + "\n```", markdown)
                        slides = [s for s in prs.slides
                                  if any(sh.has_text_frame and sh.text == rel for sh in s.shapes)
                                  and any(sh.has_text_frame and " · CODE · PAGE " in sh.text
                                          for sh in s.shapes)]
                        self.assertTrue(slides)
                        actual = []
                        for slide in slides:
                            body = next(sh for sh in slide.shapes
                                        if sh.has_text_frame and sh.left == build.Inches(0.8)
                                        and sh.top == build.Inches(1.95))
                            lines = [p.text for p in body.text_frame.paragraphs]
                            self.assertLessEqual(len(lines), build.MAX_CODE_LINES)
                            self.assertTrue(all(len(line) <= build.MAX_CODE_COLUMNS for line in lines))
                            self.assertLessEqual(body.left + body.width, prs.slide_width)
                            self.assertLessEqual(body.top + body.height, prs.slide_height)
                            actual.extend(lines)
                        expected = [chunk for line in source
                                    for chunk in ([line[i:i + build.MAX_CODE_COLUMNS]
                                                   for i in range(0, len(line), build.MAX_CODE_COLUMNS)]
                                                  or [""])]
                        self.assertEqual(actual, expected)

    def test_component_concept_flows_share_layout_and_show_direction(self):
        build.CFG.update(solutions="solutions", flag="")
        layouts = []
        for number, arrow_type in ((14, MSO_SHAPE.DOWN_ARROW), (15, MSO_SHAPE.UP_ARROW)):
            with self.subTest(step=number):
                prs = build.new_prs()
                build.concept_slide(prs, build.main_track.STEPS[number - 1])
                slide = prs.slides[0]
                nodes = [next(sh for sh in slide.shapes if sh.has_text_frame and sh.text == label)
                         for label in concepts.MAIN[number][3]]
                self.assertLess(nodes[0].top, nodes[1].top)
                self.assertLess(nodes[1].top, nodes[2].top)
                arrows = [sh for sh in slide.shapes
                          if sh.shape_type == 1 and sh.auto_shape_type == arrow_type]
                self.assertEqual(len(arrows), 2)
                for i, arrow in enumerate(arrows):
                    self.assertGreaterEqual(arrow.top + 2, nodes[i].top + nodes[i].height)
                    self.assertLessEqual(arrow.top + arrow.height, nodes[i + 1].top + 2)
                layouts.append([(sh.left, sh.top, sh.width, sh.height) for sh in nodes + arrows])
        self.assertEqual(len(layouts), 2)
        if len(layouts) == 2:
            self.assertEqual(layouts[0], layouts[1])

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
                    concept_index = next(i for i, texts in enumerate(slides)
                                         if any(" · CONCEPT" in text for text in texts))
                    follow_index = next(i for i, texts in enumerate(slides) if "Follow along" in texts)
                    self.assertLess(concept_index, follow_index)
                    self.assertEqual(
                        sum(any(" · CONCEPT" in text for text in slide) for slide in slides),
                        1,
                    )
                    if explanations[step["n"]] is not None:
                        self.assertIn("WHAT IS IT?", slides[concept_index])
                        self.assertIn("WHY USE IT?", slides[concept_index])
                    for shape in prs.slides[concept_index].shapes:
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
                follow_index = next(i for i, row in enumerate(texts) if "Follow along" in row)
                self.assertIn(detail["title"], texts[follow_index + 1])

    def test_container_template_keeps_hand_edited_slides(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.add_step(prs, build.main_track.STEPS[15])
        template = Presentation(build.ROOT / "slides/build/container-components.pptx")
        actual_slides = [slide for slide in list(prs.slides)[1:-1]
                         if not any(sh.has_text_frame and (" · CODE · PAGE " in sh.text or
                                    sh.text == deep_dives.MAIN[16]["title"] or
                                    sh.text == "STEP 16 · LEVEL 1") for sh in slide.shapes)]
        template_slides = [slide for slide in template.slides
                           if not any(sh.has_text_frame and sh.text in ("STEP 16 · CODE", "STEP 16 · LEVEL 1")
                                      for sh in slide.shapes)]
        for actual, expected in zip(actual_slides, template_slides, strict=True):
            for shape, original in zip(actual.shapes, expected.shapes, strict=True):
                self.assertEqual(shape.element.xml, original.element.xml)

    def test_starting_project_template_keeps_hand_edited_slides(self):
        build.CFG.update(solutions="solutions", flag="")
        prs = build.new_prs()
        build.add_step(prs, build.main_track.STEPS[0])
        template = Presentation(build.ROOT / "slides/build/starting-project.pptx")
        actual_slides = [slide for slide in list(prs.slides)[1:-1]
                         if not any(sh.has_text_frame and " · CODE · PAGE " in sh.text
                                    for sh in slide.shapes)]
        template_slides = [slide for slide in template.slides
                           if not any(sh.has_text_frame and sh.text == "STEP 1 · CODE"
                                      for sh in slide.shapes)]
        for actual, expected in zip(actual_slides, template_slides, strict=True):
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

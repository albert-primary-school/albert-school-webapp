import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { AUDITED_ROUTES } from "./routes";

const A11Y_VIEWPORTS = [
  { name: "mobile", width: 375, height: 812 },
  { name: "desktop", width: 1280, height: 800 },
] as const;

const BLOCKING_IMPACTS = new Set(["critical", "serious"]);

test.describe("Accessibility compliance (WCAG 2.1 AA via axe-core)", () => {
  for (const viewport of A11Y_VIEWPORTS) {
    test.describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.use({
        viewport: { width: viewport.width, height: viewport.height },
      });

      for (const route of AUDITED_ROUTES) {
        test(`${route} has no critical or serious WCAG 2.1 AA violations`, async ({
          page,
        }) => {
          await page.goto(route, { waitUntil: "networkidle" });

          const results = await new AxeBuilder({ page })
            .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
            .analyze();

          const blocking = results.violations.filter(
            (v) => v.impact && BLOCKING_IMPACTS.has(v.impact),
          );

          const summary = blocking.map((v) => ({
            id: v.id,
            impact: v.impact,
            description: v.description,
            helpUrl: v.helpUrl,
            nodes: v.nodes.slice(0, 5).map((n) => n.target.join(" ")),
          }));

          expect(
            blocking,
            `Accessibility violations on ${route} (${viewport.name}):\n${JSON.stringify(summary, null, 2)}`,
          ).toEqual([]);
        });
      }
    });
  }
});

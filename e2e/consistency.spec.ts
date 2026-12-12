import { expect, test } from "@playwright/test";
import { AUDITED_ROUTES } from "./routes";

/**
 * Allowed computed font sizes for Panda `button` recipe variants (sm=0.875rem, md=1rem, lg=1.125rem)
 * assuming standard 16px root font size.
 */
const ALLOWED_BUTTON_FONT_SIZES_PX = [14, 16, 18];
const MIN_BUTTON_HEIGHT_PX = 40;

interface ButtonIssue {
  route: string;
  text: string;
  fontSize: number;
  height: number;
  reason: string;
}

interface HeadingSnapshot {
  route: string;
  tag: string;
  text: string;
  fontSize: number;
  fontWeight: string;
  fontFamily: string;
}

test.describe("Visual and design-token consistency", () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test("recipe buttons (.btn) use consistent font-size tokens and touch targets across all routes", async ({
    page,
  }) => {
    const issues: ButtonIssue[] = [];

    for (const route of AUDITED_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });

      const routeIssues = await page.evaluate(
        ({ routePath, allowedSizes, minHeight }) => {
          const found: ButtonIssue[] = [];
          const buttons = Array.from(document.querySelectorAll(".btn"));

          for (const el of buttons) {
            const style = window.getComputedStyle(el);
            if (style.display === "none" || style.visibility === "hidden") {
              continue;
            }
            const rect = el.getBoundingClientRect();
            if (rect.width === 0 || rect.height === 0) continue;

            const fontSize = Math.round(parseFloat(style.fontSize) * 10) / 10;
            const height = Math.round(rect.height);
            const text = (el.textContent ?? "").trim().slice(0, 40);

            if (!allowedSizes.some((s) => Math.abs(s - fontSize) <= 0.5)) {
              found.push({
                route: routePath,
                text,
                fontSize,
                height,
                reason: `Unexpected button fontSize ${fontSize}px (expected one of ${allowedSizes.join(", ")}px)`,
              });
            }

            if (height < minHeight) {
              found.push({
                route: routePath,
                text,
                fontSize,
                height,
                reason: `Button height ${height}px is below minimum ${minHeight}px`,
              });
            }
          }

          return found;
        },
        {
          routePath: route,
          allowedSizes: ALLOWED_BUTTON_FONT_SIZES_PX,
          minHeight: MIN_BUTTON_HEIGHT_PX,
        },
      );

      issues.push(...routeIssues);
    }

    expect(
      issues,
      `Found inconsistent button styles:\n${JSON.stringify(issues, null, 2)}`,
    ).toEqual([]);
  });

  test("headings (h1-h4) maintain a consistent typographic hierarchy across routes", async ({
    page,
  }) => {
    const hierarchyIssues: string[] = [];

    for (const route of AUDITED_ROUTES) {
      await page.goto(route, { waitUntil: "networkidle" });

      const headings = await page.evaluate((routePath) => {
        const result: HeadingSnapshot[] = [];
        for (const el of Array.from(
          document.querySelectorAll("main h1, main h2, main h3, main h4"),
        )) {
          const style = window.getComputedStyle(el);
          if (style.display === "none" || style.visibility === "hidden") {
            continue;
          }
          const rect = el.getBoundingClientRect();
          if (rect.width === 0 || rect.height === 0) continue;

          result.push({
            route: routePath,
            tag: el.tagName.toLowerCase(),
            text: (el.textContent ?? "").trim().slice(0, 50),
            fontSize: Math.round(parseFloat(style.fontSize) * 10) / 10,
            fontWeight: style.fontWeight,
            fontFamily: style.fontFamily,
          });
        }
        return result;
      }, route);

      const h1s = headings.filter((h) => h.tag === "h1");
      const h2s = headings.filter((h) => h.tag === "h2");

      if (h1s.length > 0 && h2s.length > 0) {
        const minH1 = Math.min(...h1s.map((h) => h.fontSize));
        const maxH2 = Math.max(...h2s.map((h) => h.fontSize));
        if (maxH2 > minH1) {
          hierarchyIssues.push(
            `${route}: h2 (${maxH2}px) is larger than h1 (${minH1}px)`,
          );
        }
      }
    }

    expect(
      hierarchyIssues,
      `Heading hierarchy issues:\n${hierarchyIssues.join("\n")}`,
    ).toEqual([]);
  });
});

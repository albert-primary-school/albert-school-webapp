import { expect, test } from "@playwright/test";
import { AUDITED_ROUTES, AUDIT_VIEWPORTS } from "./routes";

interface OverflowFinding {
  selector: string;
  text: string;
  right: number;
  viewportWidth: number;
}

interface ClippingFinding {
  selector: string;
  text: string;
  scrollWidth: number;
  clientWidth: number;
}

test.describe("Responsive overflow and wrapping checks", () => {
  for (const viewport of AUDIT_VIEWPORTS) {
    test.describe(`${viewport.name} (${viewport.width}x${viewport.height})`, () => {
      test.use({
        viewport: { width: viewport.width, height: viewport.height },
      });

      for (const route of AUDITED_ROUTES) {
        test(`${route} has no horizontal overflow or unintended clipping`, async ({
          page,
        }) => {
          await page.goto(route, { waitUntil: "networkidle" });

          const { docScrollWidth, innerWidth, overflowing, clipped } =
            await page.evaluate(() => {
              const innerW = window.innerWidth;
              const docScrollW = document.documentElement.scrollWidth;

              const describeEl = (el: Element): string => {
                const tag = el.tagName.toLowerCase();
                const id = el.id ? `#${el.id}` : "";
                const cls =
                  typeof el.className === "string" && el.className.trim()
                    ? `.${el.className.trim().split(/\s+/).slice(0, 2).join(".")}`
                    : "";
                return `${tag}${id}${cls}`;
              };

              const isInsideHorizontalScroller = (el: Element): boolean => {
                let parent = el.parentElement;
                while (parent && parent !== document.body) {
                  const style = window.getComputedStyle(parent);
                  if (
                    style.overflowX === "auto" ||
                    style.overflowX === "scroll" ||
                    style.overflowX === "hidden" ||
                    style.overflowX === "clip"
                  ) {
                    return true;
                  }
                  parent = parent.parentElement;
                }
                return false;
              };

              const overflowFindings: OverflowFinding[] = [];
              const clippingFindings: ClippingFinding[] = [];

              for (const el of Array.from(document.querySelectorAll("*"))) {
                const style = window.getComputedStyle(el);
                if (
                  style.display === "none" ||
                  style.visibility === "hidden" ||
                  style.opacity === "0"
                ) {
                  continue;
                }

                const rect = el.getBoundingClientRect();
                if (rect.width === 0 || rect.height === 0) continue;

                // Check horizontal viewport overflow
                if (
                  rect.right > innerW + 1 &&
                  !isInsideHorizontalScroller(el)
                ) {
                  overflowFindings.push({
                    selector: describeEl(el),
                    text: (el.textContent ?? "").trim().slice(0, 60),
                    right: Math.round(rect.right),
                    viewportWidth: innerW,
                  });
                }

                // Check unintended text clipping on headings & buttons
                const tag = el.tagName.toLowerCase();
                if (
                  ["h1", "h2", "h3", "h4", "button", "a"].includes(tag) &&
                  (style.overflowX === "hidden" ||
                    style.overflowX === "clip") &&
                  style.textOverflow !== "ellipsis" &&
                  el.scrollWidth > el.clientWidth + 2
                ) {
                  clippingFindings.push({
                    selector: describeEl(el),
                    text: (el.textContent ?? "").trim().slice(0, 60),
                    scrollWidth: el.scrollWidth,
                    clientWidth: el.clientWidth,
                  });
                }
              }

              return {
                docScrollWidth: docScrollW,
                innerWidth: innerW,
                overflowing: overflowFindings.slice(0, 10),
                clipped: clippingFindings.slice(0, 10),
              };
            });

          expect(
            docScrollWidth,
            `Document horizontal overflow on ${route} at ${viewport.width}px (scrollWidth=${docScrollWidth}, innerWidth=${innerWidth}). Offending elements: ${JSON.stringify(overflowing, null, 2)}`,
          ).toBeLessThanOrEqual(innerWidth + 1);

          expect(
            clipped,
            `Unintended text clipping on ${route} at ${viewport.width}px`,
          ).toEqual([]);
        });
      }
    });
  }
});

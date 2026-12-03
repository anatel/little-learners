import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

const css = readFileSync(join(__dirname, "../app/globals.css"), "utf8");

// The declarations of the rule whose selector is exactly `selector`.
function rule(selector: string): string {
  const match = css.match(new RegExp(`(?:^|\\n)${selector}\\s*{([^}]*)}`));
  if (!match) throw new Error(`no ${selector} rule in globals.css`);
  return match[1];
}

test("html is a fixed box covering the visible screen, so the window can't scroll", () => {
  const html = rule("html");
  expect(html).toMatch(/position:\s*fixed/);
  expect(html).toMatch(/inset:\s*0/);
  expect(html).toMatch(/overflow:\s*hidden/);
});

test("body fills the box and scrolls inside it when a page is taller", () => {
  const body = rule("body");
  expect(body).toMatch(/height:\s*100%/);
  expect(body).toMatch(/overflow-y:\s*auto/);
});

test("the root styles don't size the page with vh, vw or dvh", () => {
  expect(rule("html")).not.toMatch(/\d(vh|vw|dvh)/);
  expect(rule("body")).not.toMatch(/\d(vh|vw|dvh)/);
});

import React from "react";
import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ScrollingWheel } from "../test-support/scrolling-wheel.js";

function render(children, props = {}) {
  return renderToStaticMarkup(
    React.createElement(ScrollingWheel, props, children),
  );
}

void test("an empty wheel renders nothing", () => {
  assert.equal(render([null, false, undefined]), "");
});

void test("the scroller is a named, keyboard-focusable region", () => {
  const html = render("Oak", { "aria-label": "Tree" });
  assert.match(html, /^<rolling-wheel-scroller /);
  assert.match(html, /aria-label="Tree"/);
  assert.match(html, /role="region"/);
  assert.match(html, /tabindex="0"/i);
});

void test("every copy repeats the supplied children in order, including zero", () => {
  const html = render([
    0,
    null,
    ["Oak", false],
    React.createElement("span", { key: "birch" }, "Birch"),
  ]);
  assert.doesNotMatch(html, /<div\b/);
  const rows = Array.from(
    html.matchAll(/<rolling-wheel-row[^>]*>(.*?)<\/rolling-wheel-row>/gs),
    (match) => match[1],
  );
  const expected = ["0", "Oak", "<span>Birch</span>"];
  assert.ok(rows.length >= expected.length * 3);
  assert.equal(rows.length % expected.length, 0);
  for (const [index, row] of rows.entries()) {
    assert.equal(row, expected[index % expected.length]);
  }
});

void test("only the middle copy is exposed to assistive technology", () => {
  const children = ["Oak", "Maple", "Birch"];
  const html = render(children, { index: -1 });
  const rows = Array.from(
    html.matchAll(/<rolling-wheel-row aria-hidden="(true|false)">/g),
    (match) => match[1],
  );
  const start = (rows.length - children.length) / 2;
  assert.ok(start >= children.length);
  assert.equal(start % children.length, 0);
  for (const [index, hidden] of rows.entries()) {
    assert.equal(
      hidden,
      String(index < start || index >= start + children.length),
    );
  }
});

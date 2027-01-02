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
  const groups = Array.from(
    html.matchAll(/<div aria-hidden="(?:true|false)">(.*?)<\/div>/gs),
    (match) => match[1],
  );
  assert.ok(groups.length >= 3);
  for (const group of groups) {
    assert.equal(
      group,
      [
        "<rolling-wheel-row>0</rolling-wheel-row>",
        "<rolling-wheel-row>Oak</rolling-wheel-row>",
        "<rolling-wheel-row><span>Birch</span></rolling-wheel-row>",
      ].join(""),
    );
  }
});

void test("only the middle copy is exposed to assistive technology", () => {
  const html = render(["Oak", "Maple", "Birch"], { index: -1 });
  const copies = Array.from(
    html.matchAll(/<div aria-hidden="(true|false)">/g),
    (match) => match[1],
  );
  assert.ok(copies.length >= 3);
  assert.equal(copies.length % 2, 1);
  assert.deepEqual(
    copies.filter((value) => value === "false"),
    ["false"],
  );
  assert.equal(copies[Math.floor(copies.length / 2)], "false");
});

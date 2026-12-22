import React from "react";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";
import assert from "node:assert/strict";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";

const render = (type, props, ...children) =>
  renderToStaticMarkup(React.createElement(type, props, ...children));

void test("a wheel is one element around its children", () => {
  assert.equal(
    render(RollingWheel, { className: "a" }, "Oak"),
    '<rolling-wheel class="a">Oak</rolling-wheel>',
  );
});

void test("a wheel hands its index to CSS", () => {
  assert.match(
    render(RollingWheel, { index: 3 }, "Oak"),
    /data-index="3" style="--rolling-wheel-index:3"/,
  );
});

void test("a labelled wheel is read as its label", () => {
  assert.match(
    render(RollingWheel, { "aria-label": "Oak", index: 0 }, "Oak"),
    /role="img".* aria-label="Oak"/,
  );
});

void test("a number has a wheel per digit, a value and a label", () => {
  const html = render(RollingNumber, { digits: 3, value: 42 });
  assert.equal(html.match(/<rolling-wheel>/g)?.length ?? 0, 3);
  assert.match(html, /aria-label="42"/);
  assert.match(html, /--rolling-number-value:42/);
  assert.equal(
    render(RollingNumber, { digits: 3, value: 1234 }).match(/<rolling-wheel>/g)
      ?.length ?? 0,
    4,
  );
});

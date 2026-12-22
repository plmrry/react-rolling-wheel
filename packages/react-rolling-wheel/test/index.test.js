import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { RollingNumber, RollingWheel } from "react-rolling-wheel";

const render = (type, props, ...children) =>
  renderToStaticMarkup(createElement(type, props, ...children));

test("a wheel is one element around its children", () => {
  assert.equal(
    render(RollingWheel, { className: "a" }, "Oak"),
    '<rolling-wheel class="a">Oak</rolling-wheel>',
  );
});

test("a wheel hands its index to CSS", () => {
  assert.match(
    render(RollingWheel, { index: 3 }, "Oak"),
    /data-index="3" style="--rolling-wheel-index:3"/,
  );
});

test("a labelled wheel is read as its label", () => {
  assert.match(
    render(RollingWheel, { "aria-label": "Oak", index: 0 }, "Oak"),
    /role="img".* aria-label="Oak"/,
  );
});

test("a number has a wheel per digit, a value and a label", () => {
  const html = render(RollingNumber, { digits: 3, value: 42 });
  assert.equal(html.match(/<rolling-wheel>/g).length, 3);
  assert.match(html, /aria-label="42"/);
  assert.match(html, /--rolling-number-value:42/);
  assert.equal(
    render(RollingNumber, { digits: 3, value: 1234 }).match(/<rolling-wheel>/g)
      .length,
    4,
  );
});

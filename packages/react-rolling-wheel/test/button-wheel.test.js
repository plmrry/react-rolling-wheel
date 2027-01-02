import React from "react";
import assert from "node:assert/strict";
import test from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { ButtonWheel } from "../test-support/scrolling-wheel.js";

const trees = ["Oak", "Maple", "Birch", "Cedar"];

const position = (props) =>
  Number(
    /--rolling-wheel-position:(-?\d+)/.exec(
      renderToStaticMarkup(
        React.createElement(
          ButtonWheel,
          { "aria-label": "Tree", ...props },
          trees,
        ),
      ),
    )?.[1],
  );

void test("an empty button wheel renders nothing", () => {
  assert.equal(
    renderToStaticMarkup(
      React.createElement(ButtonWheel, { "aria-label": "Tree" }, [null]),
    ),
    "",
  );
});

void test("only the selected face is exposed, between two named buttons", () => {
  const html = renderToStaticMarkup(
    React.createElement(ButtonWheel, { "aria-label": "Tree", index: 5 }, trees),
  );
  assert.equal(position({ index: 5 }), 5);
  assert.deepEqual(
    Array.from(html.matchAll(/<div aria-hidden="false">(.*?)</g), (m) => m[1]),
    ["Maple"],
  );
  assert.deepEqual(
    Array.from(html.matchAll(/<button aria-label="(.*?)"/g), (m) => m[1]),
    ["Tree +1", "Tree −1"],
  );
});

void test("buttons report a wrapped index, and the wheel rolls the short way", (context) => {
  const moves = [];
  const picks = [];
  const at = (state, index) => {
    context.mock.method(React, "useState", () => [
      state,
      (next) => moves.push(next),
    ]);
    return ButtonWheel({
      "aria-label": "Tree",
      children: trees,
      index,
      onIndexChange: (next) => picks.push(next),
    }).props.children;
  };

  const [up, , down] = at(3, 3);
  up.props.onClick();
  down.props.onClick();
  assert.deepEqual(picks, [0, 2]);
  assert.deepEqual(moves, []);

  at(3, 0);
  at(0, 3);
  assert.deepEqual(moves, [4, -1]);

  at(3, undefined)[0].props.onClick();
  assert.deepEqual(moves, [4, -1, 4]);
});

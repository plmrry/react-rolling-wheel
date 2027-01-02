import React from "react";
import assert from "node:assert/strict";
import test from "node:test";
import { ScrollingWheel } from "../test-support/scrolling-wheel.js";

void test("the controlled index wraps and recenters without changing the selected row or offset", (context) => {
  context.mock.method(React, "useRef", (current) => ({ current }));
  const layout = context.mock.method(React, "useLayoutEffect", () => {});
  const picks = [];
  const { children, onScroll, ref } = ScrollingWheel({
    children: ["Oak", "Maple", "Birch"],
    index: -1,
    onIndexChange: (index) => picks.push(index),
  }).props;

  const middle = Math.floor(children.length / 2);
  const scroller = {
    children: children.map((group, copy) => ({
      children: group.props.children.map((_, index) => ({
        getBoundingClientRect() {
          const top = copy * 60 + index * 20 - scroller.scrollTop;
          return { bottom: top + 20, height: 20, top };
        },
      })),
      getBoundingClientRect: () => ({
        height: 60,
        top: copy * 60 - scroller.scrollTop,
      }),
    })),
    clientHeight: 40,
    getBoundingClientRect: () => ({ top: 0 }),
    scrollHeight: children.length * 60,
    scrollTo({ behavior, top }) {
      assert.equal(behavior, "instant");
      this.scrollTop = top;
    },
    scrollTop: 0,
  };
  ref.current = scroller;
  const effect = layout.mock.calls[0].arguments[0];
  assert.ok(effect);
  effect();
  assert.equal(scroller.scrollTop, middle * 60 + 30);
  onScroll({ currentTarget: scroller });
  assert.deepEqual(picks, []);

  scroller.scrollTop += 20;
  onScroll({ currentTarget: scroller });
  assert.deepEqual(picks, [0]);

  for (const position of [7, scroller.scrollHeight - 67]) {
    scroller.scrollTop = position;
    onScroll({ currentTarget: scroller });
    const offset = (position + 20) % 60;
    assert.equal(scroller.scrollTop, middle * 60 + offset - 20);
    onScroll({ currentTarget: scroller });
  }
  assert.deepEqual(picks, [0, 1, 0]);
});

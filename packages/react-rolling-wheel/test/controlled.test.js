import { RollingNumber, RollingWheel } from "@react-rolling-wheel/package";
import assert from "node:assert/strict";
import test from "node:test";

void test("rejected scrolls leave the next proposal based on the controlled value", () => {
  const proposals = [];
  const element = RollingNumber({
    "aria-label": "Minutes",
    onValueChange: (next) => proposals.push(next),
    scrollable: true,
    value: 59,
  });
  const number = element.type(element.props);
  const units = number.props.children.at(-1);
  const rows = units.props.children[1];
  const { children, onScroll, ref } = rows.type(rows.props).props;
  const style = new Map(Object.entries(number.props.style));
  const scroller = {
    childElementCount: children.length,
    clientHeight: 40,
    dataset: {},
    parentElement: {
      parentElement: {
        style: {
          getPropertyValue: (key) => style.get(key),
          setProperty: (key, value) => style.set(key, value),
        },
      },
    },
    previousElementSibling: { childElementCount: 10 },
    scrollHeight: number.props.style["--rows"] * 20,
    scrollTop: 0,
  };
  ref(scroller);
  scroller.scrollTop += 20;
  onScroll({ currentTarget: scroller });
  scroller.scrollTop -= 20;
  onScroll({ currentTarget: scroller });
  assert.deepEqual(proposals, [60, 58]);
  assert.equal(style.get("--rolling-number-value"), 59);
});

void test("a picker reports faces from its index, across the wraparound", () => {
  const picks = [];
  const element = RollingWheel({
    "aria-label": "Tree",
    "aria-valuetext": "Birch",
    children: ["Oak", "Maple", "Birch"],
    index: 2,
    onIndexChange: (next) => picks.push(next),
    scrollable: true,
  });
  const rows = element.type(element.props).props.children[1];
  const { onScroll, ref } = rows.type(rows.props).props;
  const scroller = {
    clientHeight: 40,
    dataset: {},
    previousElementSibling: { childElementCount: 3 },
    scrollHeight: 87 * 20,
    scrollTop: 0,
  };
  ref(scroller);
  scroller.scrollTop += 20;
  onScroll({ currentTarget: scroller });
  scroller.scrollTop -= 60;
  onScroll({ currentTarget: scroller });
  scroller.scrollTop -= 20;
  onScroll({ currentTarget: scroller });
  assert.deepEqual(picks, [0, 1]);
});

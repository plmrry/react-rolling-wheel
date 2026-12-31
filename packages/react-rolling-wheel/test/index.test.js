import React from "react";
import { RollingNumber, RollingWheel } from "@react-rolling-wheel/package";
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
  const html = render(RollingWheel, { "aria-label": "Oak", index: 0 }, "Oak");
  assert.match(html, /role="img"/);
  assert.match(html, /aria-label="Oak"/);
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

void test("time mode exposes one time and hides the visual faces", () => {
  const html = render(
    RollingWheel,
    { "aria-label": "9 AM", ariaMode: "time", dateTime: "09:00", index: 1 },
    "8",
    "9",
  );
  assert.match(html, /<time dateTime="09:00"[^>]*>9 AM<\/time>/i);
  assert.match(
    html,
    /<rolling-wheel data-index="1"[^>]*aria-hidden="true">89<\/rolling-wheel>/,
  );
  assert.doesNotMatch(html, /role="img"|aria-label|ariaMode=/);
});

void test("time mode uses the supplied value without a label", () => {
  assert.match(
    render(RollingWheel, { ariaMode: "time", dateTime: "2026-12-22" }),
    /<time[^>]*>2026-12-22<\/time>/,
  );
});

for (const component of [RollingWheel, RollingNumber]) {
  const props = component === RollingWheel ? { index: 2 } : { value: 2 };
  for (const ariaMode of ["meter", "progressbar"]) {
    void test(component.name + " derives the " + ariaMode + " value", () => {
      const html = render(component, {
        ...props,
        "aria-labelledby": "label",
        "aria-valuemax": 5,
        ariaMode,
      });
      assert.match(html, /aria-valuenow="2"/);
      assert.match(html, /aria-valuemax="5"/);
      assert.match(html, /aria-labelledby="label"/);
      assert.ok(html.includes('role="' + ariaMode + '"'));
      assert.doesNotMatch(html, /ariaMode|role="img"/);
    });
  }
  for (const ariaMode of ["status", "timer"]) {
    void test(
      component.name + " exposes a single " + ariaMode + " value",
      () => {
        const html = render(component, {
          ...props,
          "aria-label": "Elapsed",
          ariaMode,
          valueText: "2 minutes",
        });
        assert.ok(html.includes('role="' + ariaMode + '"'));
        assert.match(html, /<span aria-label="Elapsed"[^>]*>2 minutes<\/span>/);
        assert.match(html, /<rolling-[^>]*aria-hidden="true"/);
        assert.doesNotMatch(html, /valueText|ariaMode|aria-live/);
      },
    );
  }
  void test(component.name + " can be decorative or a named image", () => {
    const hidden = render(component, { ...props, ariaMode: "decorative" });
    assert.match(hidden, /aria-hidden="true"/);
    assert.doesNotMatch(hidden, /role=|aria-label/);
    const image = render(component, {
      ...props,
      "aria-label": "Two",
      ariaMode: "image",
    });
    assert.match(image, /aria-label="Two"/);
    assert.match(image, /role="img"/);
  });
}

void test("numbers use their value for status and dateTime for time", () => {
  assert.match(
    render(RollingNumber, { ariaMode: "status", value: 12 }),
    />12<\/span>/,
  );
  assert.match(
    render(RollingNumber, { ariaMode: "time", dateTime: "12:00", value: 12 }),
    />12:00<\/time>/,
  );
});

void test("a scrollable wheel lies under a named scroller", () => {
  const faces = ["Oak", "Maple", "Birch"].map((tree) =>
    React.createElement("span", { key: tree }, tree),
  );
  const html = render(
    RollingWheel,
    {
      "aria-label": "Tree",
      className: "a",
      onIndexChange() {},
      scrollable: true,
    },
    faces,
  );
  assert.match(html, /^<rolling-scroller class="a" style="--rows:87">/);
  assert.match(html, /<rolling-wheel data-index="0"><span>Oak<\/span>/);
  assert.match(html, /<div role="group" aria-label="Tree" tabindex="0">/);
  assert.equal(
    html.match(/<span data-triple|<span data-start|<span><\/span>/g)?.length,
    31,
  );
  assert.equal(html.match(/data-triple/g)?.length, 28);
  assert.equal(html.match(/data-start/g)?.length, 1);
  assert.doesNotMatch(html, /scrollable|onIndexChange/);
});

void test("a scrollable wheel with an index is a spin button", () => {
  const picker = (index) =>
    render(
      RollingWheel,
      {
        "aria-label": "Tree",
        "aria-valuetext": "Birch",
        index,
        onIndexChange() {},
        scrollable: true,
      },
      ["Oak", "Maple", "Birch"].map((tree) =>
        React.createElement("span", { key: tree }, tree),
      ),
    );
  assert.match(
    picker(2),
    /^<rolling-scroller data-index="2" style="--rolling-wheel-base:2;--rows:87"><rolling-wheel aria-hidden="true"/,
  );
  assert.match(
    picker(2),
    /<div role="spinbutton" aria-label="Tree" aria-valuemax="2" aria-valuemin="0" aria-valuenow="2" aria-valuetext="Birch"/,
  );
  assert.match(picker(5), /aria-valuenow="2"/);
  assert.match(picker(-1), /aria-valuenow="2"/);
});

void test("each digit of a scrollable number is a spin button", () => {
  const html = render(RollingNumber, {
    "aria-label": "Miles",
    digits: 3,
    onValueChange() {},
    scrollable: true,
    value: 42,
  });
  assert.match(html, /^<rolling-number aria-label="Miles" role="group"/);
  assert.match(html, /--rolling-number-value:42/);
  assert.deepEqual(
    Array.from(html.matchAll(/<div role="spinbutton"[^>]*>/g), ([tag]) =>
      /aria-label="([^"]*)".*aria-valuenow="(\d)"/.exec(tag)?.slice(1),
    ),
    [
      ["Miles ×100", "0"],
      ["Miles ×10", "4"],
      ["Miles ×1", "2"],
    ],
  );
  assert.equal(html.match(/data-triple/g)?.length, 90);
  assert.doesNotMatch(html, /onValueChange|scrollable/);
});

void test("a wheel with buttons rolls on past either end", () => {
  const picks = [];
  const element = RollingWheel({
    "aria-label": "Tree",
    "aria-valuetext": "Oak",
    buttons: true,
    children: ["Oak", "Maple", "Birch"],
    index: 0,
    onIndexChange: (next) => picks.push(next),
  });
  const buttons = element.type(element.props).props.children[1];
  const [up, , down] = buttons.type(buttons.props).props.children;
  up.props.onClick();
  down.props.onClick();
  assert.deepEqual(picks, [1, -1]);
  const html = renderToStaticMarkup(element);
  assert.match(html, /<span aria-label="Tree" role="status"[^>]*>Oak</);
  assert.match(html, /--rolling-wheel-base:0/);
  assert.doesNotMatch(html, /disabled|onIndexChange/);
});

void test("each digit with buttons adds its place, within the digits", () => {
  const buttons = (value) =>
    Array.from(
      render(RollingNumber, {
        "aria-label": "Miles",
        buttons: true,
        digits: 2,
        onValueChange() {},
        value,
      }).matchAll(/<button aria-label="([^"]*)"([^>]*)>/g),
      ([, label, rest]) => label + (rest.includes("disabled") ? " off" : ""),
    );
  assert.deepEqual(buttons(5), [
    "Miles +10",
    "Miles −10 off",
    "Miles +1",
    "Miles −1",
  ]);
  assert.deepEqual(buttons(99), [
    "Miles +10 off",
    "Miles −10",
    "Miles +1 off",
    "Miles −1",
  ]);
});

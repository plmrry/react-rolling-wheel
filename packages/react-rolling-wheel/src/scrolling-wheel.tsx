"use client";

import React from "react";
import "./styles.css";

export function ScrollingWheel(props: {
  "aria-label"?: string;
  children?: React.ReactNode;
  index?: number;
  onChange?: (event: {
    currentGroupCenter?: number;
    currentGroupTop?: number;
    groupHeight?: number;
    groupsAbove?: number;
    groupTop?: number;
    index?: number;
    percent?: number;
    scrollTop?: number;
  }) => void;
  onIndexChange?: (index: number) => void;
}) {
  const children = React.Children.toArray(props.children);

  const count = children.length;
  const middle = Math.max(3, Math.ceil(16 / Math.max(1, count)));
  const numGroups = middle * 2 + 1;
  const scroller = React.useRef<HTMLElement>(null);
  const selected = React.useRef<{ count: number; index: number } | null>(null);

  React.useLayoutEffect(() => {
    const element = scroller.current;
    if (!element || !count) return;
    const index = ((Math.trunc(props.index ?? 0) % count) + count) % count;
    if (selected.current?.count === count && selected.current.index === index)
      return;
    selected.current = { count, index };
    const groupHeight = element.scrollHeight / numGroups;
    const rowHeight = groupHeight / count;
    element.scrollTop =
      middle * groupHeight +
      (index + 0.5) * rowHeight -
      element.clientHeight / 2;
  }, [count, middle, numGroups, props.index]);

  if (!count) return null;

  function handleScroll(event: React.UIEvent<HTMLElement>) {
    const element = event.currentTarget;
    const { clientHeight, scrollHeight, scrollTop } = element;
    const groupHeight = scrollHeight / numGroups;
    const range = scrollHeight - clientHeight;
    if (!groupHeight || range < groupHeight * 2) return;
    const center = scrollTop + clientHeight / 2;
    const groupsAbove = Math.floor(center / groupHeight);
    const groupTop = groupsAbove * groupHeight;
    const offset = center - groupTop;
    if (scrollTop < range / 4 || scrollTop > range * 0.75) {
      element.scrollTo({
        behavior: "instant",
        top: scrollTop + (middle - groupsAbove) * groupHeight,
      });
    }
    if (!props.onChange && !props.onIndexChange && props.index === undefined)
      return;
    const rowHeight = groupHeight / count;
    const index = Math.min(count - 1, Math.floor(offset / rowHeight));
    if (selected.current?.index !== index) {
      selected.current = { count, index };
      props.onIndexChange?.(index);
    }
    props.onChange?.({
      currentGroupCenter: groupTop - scrollTop + groupHeight / 2,
      currentGroupTop: groupTop - scrollTop,
      groupHeight,
      groupsAbove,
      groupTop,
      index,
      percent: offset / groupHeight,
      scrollTop,
    });
  }

  return (
    <rolling-wheel-scroller
      aria-label={props["aria-label"]}
      onScroll={handleScroll}
      ref={scroller}
      role="region"
      tabIndex={0}
    >
      {Array.from({ length: numGroups }, (_, copy) => (
        <div aria-hidden={copy !== middle} key={copy}>
          {React.Children.map(children, (child) => (
            <rolling-wheel-row>{child}</rolling-wheel-row>
          ))}
        </div>
      ))}
    </rolling-wheel-scroller>
  );
}
export type ScrollingWheel = typeof ScrollingWheel;

"use client";

import React from "react";
import "./styles.css";

export function ScrollingWheel(props: {
  "aria-label"?: string;
  children?: React.ReactNode;
  index?: number;
  onIndexChange?: (index: number) => void;
}) {
  const children = React.Children.toArray(props.children);

  const count = children.length;

  const groupsPerSide = Math.max(3, Math.ceil(16 / Math.max(1, count)));

  const numGroups = groupsPerSide * 2 + 1;

  const middle = Math.floor(numGroups / 2);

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
    if (!props.onIndexChange && props.index === undefined) return;
    const rowHeight = groupHeight / count;
    const index = Math.min(count - 1, Math.floor(offset / rowHeight));
    props.onIndexChange?.(index);
  }

  return (
    <rolling-wheel-scroller
      aria-label={props["aria-label"]}
      onScrollCapture={handleScroll}
      role="region"
    >
      {Array.from({ length: numGroups }, () =>
        React.Children.map(children, (child) => (
          <rolling-wheel-row>{child}</rolling-wheel-row>
        )),
      )}
    </rolling-wheel-scroller>
  );
}
export type ScrollingWheel = typeof ScrollingWheel;

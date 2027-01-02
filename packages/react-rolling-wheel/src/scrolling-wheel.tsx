import React from "react";
import "./styles.css";

const limit = 0.25;

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
  maximumSignificantDigits: 3,
});

export function ScrollingWheel(props: {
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

  const numChildren = children.length;

  if (numChildren === 0) return null;

  const numPhantomRows = 100;

  const rows = Array.from({ length: numPhantomRows }).map((_, index) => {
    const isCenter = index === Math.floor(numPhantomRows / 2);
    return (
      <rolling-wheel-row
        key={index}
        style={{
          scrollInitialTarget: isCenter ? "nearest" : undefined,
        }}
      >
        {index}
      </rolling-wheel-row>
    );
  });

  return (
    <>
      <rolling-wheel-scroller
        onScrollCapture={(event) => {
          const scroller = event.currentTarget;

          const { scrollHeight, scrollTop } = scroller;

          const scrollPercent = scrollTop / scrollHeight;

          const middle = scrollHeight * 2;

          if (scrollPercent <= limit) {
            scroller.scrollTo({
              behavior: "instant",
              top: middle,
            });
          } else if (scrollPercent >= 1 - limit) {
            scroller.scrollTo({
              behavior: "instant",
              top: middle,
            });
          }

          scroller.style.setProperty(
            "--scroll-percent",
            numberFormatter.format(scrollTop),
          );
        }}
      >
        {rows}
      </rolling-wheel-scroller>
      <rolling-wheel-3d>{props.children}</rolling-wheel-3d>
    </>
  );
}
export type ScrollingWheel = typeof ScrollingWheel;

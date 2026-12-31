import React from "react";
import "./styles.css";

const limit = 0.25;

const percentFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
  maximumSignificantDigits: 3,
  style: "percent",
});

const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
  maximumSignificantDigits: 3,
});

export function RollingWheel(props: {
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

          const { clientHeight, scrollHeight, scrollTop } = scroller;

          if (scrollTop <= 0) {
            scroller.scrollTo({
              behavior: "instant",
              top: scrollHeight,
            });
          } else if (scrollTop >= scrollHeight - clientHeight) {
            scroller.scrollTo({
              behavior: "instant",
              top: 0,
            });
          }

          const scrollPercent = scrollTop / scrollHeight;

          scroller.style.setProperty(
            "--scroll-percent",
            numberFormatter.format(scrollTop),
          );

          if (scroller === null) return;

          const parent = scroller.parentElement;

          if (!parent) return;

          parent.style.setProperty(
            "--scroll-percent",
            percentFormatter.format(scrollPercent),
          );
        }}
      >
        {rows}
      </rolling-wheel-scroller>
      <rolling-wheel-3d>{props.children}</rolling-wheel-3d>
    </>
  );
}

export function RollingNumberVersion2() {}

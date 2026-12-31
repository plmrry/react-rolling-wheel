import React from "react";
import "./styles-version-2.css";

const maxGroupSize = 500;

const minGroups = 3;

const limit = 0.25;

function _debug(...args) {
  console.debug(`%c[RollingWheel]`, "color: tomato;", ...args);
}

function getNumGroups(numChildren: number) {
  if (numChildren > maxGroupSize) return minGroups;
  const g = maxGroupSize / numChildren;
  if (g < minGroups) return minGroups;
  const isEven = g % 2 === 0;
  if (!isEven) return g;
  return g + 1;
}

export function RollingWheelVersion2<T = number>(props: {
  children?: React.ReactNode;
  onValueChange?: (value: T) => void;
  value?: T;
}) {
  const children = React.Children.toArray(props.children);

  const numChildren = children.length;

  if (numChildren === 0) return null;

  const numGroups = getNumGroups(numChildren);

  const numRows = numChildren * numGroups;

  const rowData: {
    child: React.ReactNode;
    childIndex: number;
  }[] = children.map((child, childIndex) => ({
    child,
    childIndex,
  }));

  while (rowData.length < numRows) {
    const prevTop = rowData.at(-numChildren);
    rowData.push({
      child: prevTop?.child ?? null,
      childIndex: prevTop?.childIndex ?? 0,
    });
  }

  const startGroup = Math.floor(numGroups * 0.5);

  const startIndex = startGroup * numChildren;

  const rows = rowData.map(({ child, childIndex }, globalIndex) => {
    const key = `${globalIndex}=${childIndex}`;
    const isStart = globalIndex === startIndex;
    return (
      <rolling-wheel-row
        data-child-index={childIndex}
        data-global-index={globalIndex}
        data-start={isStart ? true : undefined}
        key={key}
        style={{
          scrollInitialTarget: isStart ? "nearest" : undefined,
        }}
      >
        {child}
      </rolling-wheel-row>
    );
  });

  return (
    <rolling-wheel-version-2
      onScrollCapture={(event) => {
        const scroller = event.currentTarget;
        const { scrollHeight, scrollTop } = scroller;

        const percent = scrollTop / scrollHeight;
        const distance = percent - 0.5;
        const distanceAbsolute = Math.abs(distance);

        const groupHeight = scrollHeight / numGroups;
        const group = scrollTop / groupHeight;
        const groupDistance = Math.ceil(group - startGroup);

        const jump = groupHeight * (groupDistance + 1) * -1;

        if (distanceAbsolute > limit) {
          // scroller.scrollBy({
          //   behavior: "instant",
          //   top: jump,
          // });
        }
      }}
    >
      {rows}
    </rolling-wheel-version-2>
  );
}

export function RollingNumberVersion2() {}

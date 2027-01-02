import type React from "react";

type ReactThing = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "rolling-wheel": ReactThing;
      "rolling-wheel-3d": ReactThing;
      "rolling-wheel-row": ReactThing;
      "rolling-wheel-scroller": ReactThing;
    }
  }
}

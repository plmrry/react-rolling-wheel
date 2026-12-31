import type React from "react";

type ReactThing = React.DetailedHTMLProps<
  React.HTMLAttributes<HTMLElement>,
  HTMLElement
>;

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "rolling-wheel-row": ReactThing;
      "rolling-wheel-version-2": ReactThing;
    }
  }
}

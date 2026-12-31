import { wheelIcon } from "./wheel-icon";

export const size = { height: 32, width: 32 };
export const contentType = "image/png";

export default function Icon() {
  return wheelIcon(size.width);
}
export type Icon = typeof Icon;

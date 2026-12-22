import { wheelIcon } from "./wheel-icon";

export const size = { height: 180, width: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return wheelIcon(size.width);
}
export type AppleIcon = typeof AppleIcon;

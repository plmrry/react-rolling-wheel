import { SteeringWheel } from "lucide-static";
import { ImageResponse } from "next/og";

const svg = SteeringWheel.replace("currentColor", "#171614");

export function wheelIcon(size: number) {
  const diameter = Math.round(size * 0.875);
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#ffc61a",
        borderRadius: size === 32 ? 7 : 0,
        display: "flex",
        height: size,
        justifyContent: "center",
        width: size,
      }}
    >
      <img
        alt=""
        height={diameter}
        src={`data:image/svg+xml,${encodeURIComponent(svg)}`}
        width={diameter}
      />
    </div>,
    { height: size, width: size },
  );
}
export type wheelIcon = typeof wheelIcon;

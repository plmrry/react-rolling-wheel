import { SteeringWheel } from "lucide-static";
import { ImageResponse } from "next/og";

const svg = SteeringWheel.replace("currentColor", "#171614");

export function wheelIcon(size: number) {
  const diameter = Math.round(size * 0.875);
  const encodedSvg = encodeURIComponent(svg);
  const srcString = `data:image/svg+xml,${encodedSvg}`;
  const backgroundColor =
    process.env.VERCEL_ENV === "production" ? "#ffc61a" : "red";
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: backgroundColor,
        borderRadius: size === 32 ? 7 : 0,
        display: "flex",
        height: size,
        justifyContent: "center",
        width: size,
      }}
    >
      <img
        alt="React Rolling Wheel Icon"
        height={diameter}
        src={srcString}
        width={diameter}
      />
    </div>,
    { height: size, width: size },
  );
}
export type wheelIcon = typeof wheelIcon;

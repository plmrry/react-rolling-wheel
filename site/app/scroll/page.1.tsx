import type React from "react";
import { RollingWheel } from "react-rolling-wheel";
import "./test.css";

const words = [
  "Acorn",
  "Anchor",
  "Autumn",
  "Basket",
  "Biscuit",
  "Boulder",
  "Breeze",
  "Bridge",
  "Bubble",
  "Butterfly",
  "Button",
  "Cactus",
  "Canvas",
  "Canyon",
  "Castle",
  "Cherry",
  "Cinnamon",
  "Clock",
  "Cloud",
  "Coconut",
  "Compass",
  "Copper",
  "Crimson",
  "Crystal",
  "Daisy",
  "Desert",
  "Diamond",
  "Dragon",
  "Echo",
  "Ember",
  "Falcon",
  "Feather",
  "Firefly",
  "Flamingo",
  "Forest",
  "Frost",
  "Galaxy",
  "Garden",
  "Glacier",
  "Guitar",
  "Harbor",
  "Helmet",
  "Honey",
  "Horizon",
  "Iron",
  "Jungle",
  "Kettle",
  "Lagoon",
  "Lantern",
  "Lavender",
  "Lemon",
  "Library",
  "Lighthouse",
  "Magnet",
  "Marble",
  "Meadow",
  "Meteor",
  "Mirror",
  "Moonlight",
  "Mountain",
  "Mushroom",
  "Ocean",
  "Olive",
  "Orbit",
  "Pebble",
  "Pencil",
  "Penguin",
  "Pepper",
  "Phoenix",
  "Pillow",
  "Planet",
  "Pumpkin",
  "Puzzle",
  "Quartz",
  "Rainbow",
  "Ribbon",
  "River",
  "Rocket",
  "Sapphire",
  "Satellite",
  "Shadow",
  "Silver",
  "Snowflake",
  "Sparrow",
  "Storm",
  "Sunset",
  "Thunder",
  "Tractor",
  "Tulip",
  "Tunnel",
  "Turtle",
  "Velvet",
  "Violin",
  "Volcano",
  "Walnut",
  "Waterfall",
  "Whisper",
  "Willow",
  "Wolf",
  "Zephyr",
];

export default function ScrollDemoPage() {
  return (
    <ScrollDemo>
      {words.map((word) => (
        <div key={word}>{word}</div>
      ))}
    </ScrollDemo>
  );
}
export type ScrollDemoPage = typeof ScrollDemoPage;

function ScrollDemo({ children }: { children: React.ReactNode }) {
  return <div className="scroll-container">{children}</div>;
}

// timeline-trigger: --above view() 75% 100%;

// /* timeline-trigger:
//   --above view() 75% 100%,
//   --below view() 0% 25%; */

// animation: move 1ms both;

// animation-trigger: --above play-forwards play-backwards;

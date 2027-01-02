import { Examples } from "./examples";

export default function Page() {
  return (
    <main className="py-12">
      <h2 className="font-serif text-5xl tracking-tight sm:text-7xl">
        ScrollingWheel
      </h2>
      <Examples />
    </main>
  );
}
export type Page = typeof Page;

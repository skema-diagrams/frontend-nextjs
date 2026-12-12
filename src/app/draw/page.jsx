import DrawClient from "./DrawClient";

export const metadata = {
  title: "Diagram Canvas: Flowcharts and System Design",
  description:
    "Draw flowcharts, system designs and diagrams on a free online canvas powered by draw.io, then export as PNG or SVG.",
  alternates: { canonical: "/draw" },
};

export default function DrawPage() {
  return <DrawClient />;
}

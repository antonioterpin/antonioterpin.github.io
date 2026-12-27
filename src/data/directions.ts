import type { publications } from "./publications";

interface Direction {
  title: string;
  href: string;
  papers: (keyof typeof publications)[];
}

// The order here is also the order of the bibliography on each page.
export const directions = {
  flow: {
    title: "Active Flow Control",
    href: "https://activefluidcontrol.com/",
    papers: [],
  },
  motion: {
    title: "Motion planning for a million robots",
    href: "/research/motion-planning/",
    papers: [
      "two-robots", "million-robots", "floating-robots", "dp-probability-spaces",
      "cooperative-marl", "feedback-optimization-swarm",
    ],
  },
  probability: {
    title: "Optimization, learning and control in probability spaces",
    href: "/research/probability-spaces/",
    papers: [
      "cooperative-marl", "stationary-lqg", "gradient-flow-sdes", "energy-matching", "jkonet-star",
      "dp-probability-spaces", "variational-analysis-wasserstein", "ot-trpo",
    ],
  },
  other: {
    title: "Other works",
    href: "/research/other/",
    papers: ["pinet", "inverted-pendulum", "ferrofluid"],
  },
} satisfies Record<string, Direction>;

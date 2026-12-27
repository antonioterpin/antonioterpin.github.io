export interface Patent {
  title: string;
  authors: string[];
  year: number;
  jurisdiction: string;
  url: string;
}

export const patents: Patent[] = [
  {
    title: "Path planning graph generation and real-time path planning for autonomous vehicles",
    authors: ["A. Terpin", "T. Horvat", "M. F. Hehn"],
    year: 2024,
    jurisdiction: "US Patent Application 18/378,525",
    url: "https://patents.google.com/patent/US20240118089A1/en",
  },
];

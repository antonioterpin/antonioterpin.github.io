import { flowLinks, publications } from "./publications";

interface Activity {
  role?: "Class project" | "Side project" | "Semester project" | "Bachelor’s thesis" | "Master’s thesis" | "Teaching assistant";
  course?: string;
  title: string;
  years?: string;
  ongoing?: boolean;
  description?: string;
  href?: string;
}

export interface Student {
  givenName: string;
  familyName: string;
  website?: string;
  activities: Activity[];
}

const optimalControl = "Dynamic Programming and Optimal Control";

function teachingAssistant(years: string): Activity {
  return { role: "Teaching assistant", title: optimalControl, years };
}

const realTimePiv: Activity = {
  role: "Class project",
  course: "Perception and Learning for Robotics",
  title: "Real-time PIV for fluid control",
  years: "2025",
};

const pivRefinement: Activity = {
  role: "Class project",
  course: "Advanced Topics in Control",
  title: "PIV refinement with ADMM",
  href: flowLinks["piv-admm"],
  years: "2025",
};

const fluidicPinball: Activity = {
  role: "Side project",
  title: "Flow tracking in the wake of a fluidic pinball using deep reinforcement learning",
};

export const students: Student[] = [
  {
    givenName: "Francesco",
    familyName: "Banelli",
    activities: [
      {
        role: "Semester project",
        title: "ART of PIV: Agentic Real-Time Particle Image Velocimetry for Active Flow Control",
        years: "2026",
        description:
          `As the flow changes, the best way to measure it can change too. Francesco and I trained an agent to choose a flow estimator for each new pair of particle images within a fixed time budget. <a href="${flowLinks["art-of-piv"]}">Published paper</a>`,
      },
      {
        ...realTimePiv,
        description:
          `Francesco helped build <a href="${flowLinks["flow-gym"]}">Flow Gym</a> to compare the speed and accuracy of flow estimators on experimental images and images generated with <a href="${flowLinks.synthpix}">SynthPix</a>. These tests yielded preliminary results for <a href="${flowLinks["art-of-piv"]}">ART of PIV</a>.`,
      },
      {
        ...pivRefinement,
        description:
          "Working with Alan Bonomi and me, Francesco trained a model to flag unreliable velocity estimates at each point in an image. We then combined the remaining estimates into a single flow field.",
      },
      {
        ...fluidicPinball,
        description:
          "Francesco helped Alan Bonomi and me train an agent to spin three cylinders in the water channel so that water flows through one side of their wake while the other stays nearly still. Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Marius",
    familyName: "Baumann",
    activities: [teachingAssistant("2025")],
  },
  {
    givenName: "Alan",
    familyName: "Bonomi",
    activities: [
      {
        role: "Master’s thesis",
        title: "Open-loop reinforcement learning",
        years: "2026",
        ongoing: true,
        description:
          "Alan is studying how an agent can improve a sequence of actions from one experiment to the next without relying on measurements to adjust its actions during a run.",
      },
      {
        role: "Semester project",
        title: "FlowGames: software stack for adversarial fluid control",
        years: "2026",
        description:
          "Alan helped build the software we use to study how two controllers with opposing goals interact in the water channel. Publication in preparation.",
      },
      {
        ...realTimePiv,
        description:
          `Alan helped develop <a href="${flowLinks.synthpix}">SynthPix</a>, which generates pairs of particle images from a known flow field. We used them to test estimators in <a href="${flowLinks["flow-gym"]}">Flow Gym</a> and obtain preliminary results for <a href="${flowLinks["art-of-piv"]}">ART of PIV</a>.`,
      },
      {
        ...pivRefinement,
        description:
          "To combine several estimates of the same flow, Alan worked with Francesco Banelli and me on ways to reject outliers and carry information from one pair of images to the next.",
      },
      {
        ...fluidicPinball,
        description:
          "In the water channel, Alan and I trained an agent to spin three cylinders so that water flows through one side of their wake while the other stays nearly still. Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Matteo",
    familyName: "Cascone",
    activities: [teachingAssistant("2026")],
  },
  {
    givenName: "Anthony N.",
    familyName: "Czubarow",
    activities: [
      {
        role: "Master’s thesis",
        title: "The magic box",
        years: "2025",
        description:
          `Anthony built the first prototype of the magic box and joined Raff’s group for his PhD in January 2026. In a <a href="${publications["inverted-pendulum"].arxiv}">paper on arXiv</a>, Anthony, Raff and I show how to use a time-of-flight camera to balance an inverted pendulum on a cart that moves along one axis.`,
      },
    ],
  },
  {
    givenName: "Federico",
    familyName: "De Giorgi",
    activities: [
      {
        role: "Semester project",
        title: "Designing a multi-element wing for fluid control in a tabletop water channel",
        years: "2026",
        description: "Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Mattia",
    familyName: "De Martino",
    activities: [
      {
        role: "Semester project",
        title:
          "Hard-constrained reinforcement learning with orthogonal projection layers for fluid control",
        years: "2026",
        description: "Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Martin",
    familyName: "Gadea",
    activities: [
      {
        role: "Semester project",
        title:
          "Learning diffusion at lightspeed: an application to single-cell dynamics prediction",
        years: "2023",
        description:
          'Martin worked with me and Nicolas Lanzetti to develop the single-cell biology application for <a href="https://jkonet-star.readthedocs.io/en/latest/" target="_blank" rel="noopener">Learning diffusion at lightspeed</a>.',
      },
    ],
  },
  {
    givenName: "Gennaro",
    familyName: "Guidone",
    activities: [teachingAssistant("2025")],
  },
  {
    givenName: "Leander",
    familyName: "Hoffmann",
    activities: [
      {
        role: "Semester project",
        title: "Advanced diffuser design for a low-cost, tabletop water channel",
        years: "2026",
        description:
          "Leander helped Fabian Weber and me redesign the diffuser in our tabletop water channel. We reduced the number of propellers from three to two and narrowed the diffuser’s opening angle to reduce the risk of flow separation along its walls.",
      },
    ],
  },
  {
    givenName: "Matteo",
    familyName: "Ingrao",
    activities: [
      {
        role: "Semester project",
        title: "Continual learning for active flow control",
        years: "2026",
        ongoing: true,
      },
    ],
  },
  {
    givenName: "Jan A.",
    familyName: "Kamm",
    website: "https://jankamm.com/",
    activities: [
      {
        role: "Master’s thesis",
        title: "On fundamental properties of active flow control",
        years: "2026",
        ongoing: true,
      },
      {
        role: "Semester project",
        title: "Contact-based optimization for collision-free motion planning",
        href: "https://jankamm.com/talks/semester-project/",
        years: "2026",
        description:
          `Building on our <a href="${publications["two-robots"].arxiv}">analysis of optimal paths for two robots</a>, we developed a method to <a href="${publications["million-robots"].arxiv}">plan paths for up to a million robots</a> in simulation. Jan and I are now working with an industrial partner on a large-scale deployment.`,
      },
      {
        role: "Bachelor’s thesis",
        title: "Trajectory Planning for Hundreds of Floating Robots",
        years: "2026",
        description:
          `Jan developed a motion planner for the <a href="/research/motion-planning/#way-of-water">Way of Water</a> fleet. His thesis earned him the <a href="https://www.sga-asspa.ch/">2026 SGA Award</a> from the Swiss Society for Automatic Control and led to our <a href="${publications["floating-robots"].arxiv}">IROS 2026 paper</a>.`,
      },
    ],
  },
  {
    givenName: "Cara",
    familyName: "Koepele",
    activities: [teachingAssistant("2023")],
  },
  {
    givenName: "Simone",
    familyName: "Licciardi",
    activities: [teachingAssistant("2026")],
  },
  {
    givenName: "Aleksa",
    familyName: "Madzarevic",
    activities: [teachingAssistant("2026")],
  },
  {
    givenName: "Alvaro",
    familyName: "Mandado Diaz",
    activities: [
      {
        role: "Semester project",
        title: "Quantum computing for active flow control",
        years: "2026",
        ongoing: true,
      },
    ],
  },
  {
    givenName: "Luxin-Gabriel",
    familyName: "Matasaru",
    activities: [
      {
        role: "Bachelor’s thesis",
        title: "World models for active flow control",
        years: "2026",
        ongoing: true,
      },
    ],
  },
  {
    givenName: "Philip",
    familyName: "Pawlowsky",
    activities: [
      {
        role: "Semester project",
        title: "Volumetric fluid-flow estimation",
        years: "2025",
        description: "Publication in preparation.",
      },
      teachingAssistant("2023–2024"),
    ],
  },
  {
    givenName: "Margot",
    familyName: "Perrichon de La Rochebrochard",
    activities: [
      {
        role: "Semester project",
        title: "Building a digital twin for the tabletop water channel",
        years: "2026",
        ongoing: true,
      },
    ],
  },
  {
    givenName: "Alexander",
    familyName: "Przybysz",
    activities: [
      {
        role: "Master’s thesis",
        title: "Designing a morphing airfoil for fluid control in a tabletop water channel",
        years: "2026",
        description:
          "Alex worked with me and Anthony N. Czubarow on morphing wing control. He designed and built the wing and trained reinforcement learning agents directly in the water channel. His objectives included maximizing the lift-to-drag ratio and minimizing drag. He also explored static optimization by searching for the best fixed wing shape through physical experiments. After completing his thesis, Alex joined Raff’s group as a member of the technical staff. Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Alain",
    familyName: "Schöbi",
    activities: [
      {
        role: "Master’s thesis",
        title: "Distributionally Robust Linear Quadratic Regulator",
        href: publications["stationary-lqg"].arxiv,
        years: "2025",
        description:
          `<a href="${publications["stationary-lqg"].doi}">Published paper</a> in <em>IEEE Control Systems Letters</em>. Alain worked with me and Nicolas Lanzetti on distributionally robust control, contributing substantially to the development of theoretical results and numerical algorithms. He was awarded the <a href="https://ethz.ch/en/the-eth-zurich/education/awards/eth-medal.html" target="_blank" rel="noopener">ETH Medal</a> for his thesis and is joining Daniel Kuhn’s group for his PhD.`,
      },
      teachingAssistant("2023"),
    ],
  },
  {
    givenName: "Max",
    familyName: "Stoll",
    activities: [
      {
        role: "Semester project",
        title: "Prediction step in particle-tracking pipelines",
        years: "2026",
        description: "Publication in preparation.",
      },
    ],
  },
  {
    givenName: "Maximilian",
    familyName: "Stralz",
    activities: [
      {
        role: "Semester project",
        title: "Baselines for closed-loop fluid control",
        years: "2025",
        description:
          "Max helped me prototype a system for collecting baseline data in my flow control experiment. He joined Gioele Zardini’s group for his master’s thesis at MIT.",
      },
      teachingAssistant("2024"),
    ],
  },
  {
    givenName: "Nicola",
    familyName: "Taddei",
    activities: [
      {
        role: "Master’s thesis",
        title: "Choreography Planning from Human Feedback",
        years: "2026",
        description:
          'Nicola worked with me, Thomas Bi and Panagiotis D. Grontas to help artists choreograph the <a href="/research/motion-planning/#way-of-water">Way of Water</a> fleet of floating robots. Using reinforcement learning from human feedback (RLHF), he trained a model to suggest new variations based on which of two choreographies an artist preferred. Publication in preparation. Nicola is now joining Davide Scaramuzza’s <a href="https://rpg.ifi.uzh.ch/">Robotics and Perception Group</a> at the University of Zurich as a PhD student.',
      },
      {
        role: "Semester project",
        title: "The 1D ARC challenge",
        years: "2025",
        description:
          "Nicola implemented and tested several algorithms to solve a 1D version of the ARC challenge.",
      },
      teachingAssistant("2024–2025"),
    ],
  },
  {
    givenName: "Alessandro B.",
    familyName: "Villanueva",
    activities: [
      {
        role: "Semester project",
        title: "Analysis of a tabletop water channel (v0)",
        years: "2025",
        description:
          'Alessandro made preliminary analyses of the first version of the tabletop water channel I used in my <a href="https://activefluidcontrol.com/hardware/v0" target="_blank" rel="noopener">flow control experiments</a>.',
      },
    ],
  },
  {
    givenName: "Oscar",
    familyName: "Von Löhneysen",
    activities: [
      {
        role: "Master’s thesis",
        title: "Semi-Explicit MPC with Hard-Constrained Neural Networks",
        years: "2025",
        description:
          "Oscar worked with me and Panagiotis D. Grontas on model predictive control. He implemented the Πnet architecture and tested it on several physical systems, including the magic box.",
      },
    ],
  },
  {
    givenName: "Fabian",
    familyName: "Weber",
    activities: [
      {
        role: "Master’s thesis",
        title: "Design improvement and realization of a tabletop water channel",
        years: "2025",
        description:
          'Fabian helped design and build version 2.0 of the tabletop water channel I use in my <a href="https://activefluidcontrol.com/hardware/v1" target="_blank" rel="noopener">flow control experiments</a>. He joined Raff’s group as a research assistant. Publication in preparation.',
      },
    ],
  },
  {
    givenName: "Laurens",
    familyName: "Wieringa",
    activities: [teachingAssistant("2026")],
  },
  {
    givenName: "Youran",
    familyName: "Wu",
    activities: [
      {
        role: "Semester project",
        title: "Preliminary design of particle seeding for a tabletop water channel",
        years: "2025",
        description:
          "Youran built a proof of concept of a system to automatically regulate seeding density in a tabletop water channel, enabling high-quality flow visualization.",
      },
    ],
  },
];

export const studentAcknowledgments = [
  {
    name: "Anthony",
    text: "My deepest thanks go to my supervisor, Antonio Terpin, whose mentorship has shaped this thesis in more ways than I can count. Time and again, he reminded me that curiosity should guide us to push boundaries and approach problems with an open mind, an ethos reflected in his own openness, creativity, and formidable analytical insight that allowed ideas to truly flourish. His feedback was never mere correction but transformation, clarifying and elevating my work in ways beyond measure. Beyond this, I am fortunate to call Antonio not only a mentor but also a friend, one who cared deeply about my growth not just as a researcher but as a person, and for that, I am especially grateful.",
  },
  {
    name: "Fabian",
    text: "Working with Antonio as supervisor was a privilege. His feedback was consistently precise, swift, and essential. Nothing was considered complete until it met a high standard, and although this often meant additional labour (not always greeted with enthusiasm), the result would not have reached its current quality without his guidance.",
  },
  {
    name: "Alain",
    text: "I reached out to Antonio, with whom I had previously collaborated, and I am deeply grateful for his responsiveness, support, and trust in accepting to supervise my thesis and for offering me this opportunity. During my master's thesis, I was then jointly supervised by Nicolas and Antonio, whose continuous guidance, constructive feedback, and encouragement shaped the experience from the very beginning. While giving me the freedom to explore ideas independently, they were always there to offer help and insightful advice, creating an inspiring and motivating environment. Their support not only fostered my scientific development but also helped me grow as an individual. Their wit, insight, and passion for research inspired me greatly, and I will always cherish the exciting whiteboard sessions with Antonio — wishing there had been more!",
  },
];

export interface TeachingPosition {
  course: string;
  url?: string;
  years: string;
  role: string;
  instructor?: string;
  notes?: string;
}

export const teachingPositions: TeachingPosition[] = [
  {
    course: optimalControl,
    url: "https://idsc.ethz.ch/education/lectures/optimal-control.html",
    years: "2023–2026",
    role: "Head teaching assistant",
    instructor: "Raff D’Andrea",
    notes:
      "I led the teaching team, prepared course materials and exams, taught recitations and gave guest lectures. Enrollment grew from 331 to 521 students.",
  },
  {
    course: "Applied Compositional Thinking for Engineers I & II",
    url: "https://applied-compositional-thinking.engineering",
    years: "2022–2023",
    role: "Teaching assistant",
    instructor: "Andrea Censi",
  },
  {
    course: "Linear System Theory",
    url: "https://federico-ramponi.unibs.it/docs/linsys2014.pdf",
    years: "2021",
    role: "Teaching assistant",
  },
  {
    course: "Control Systems",
    url: "https://www.vvz.ethz.ch/Vorlesungsverzeichnis/lerneinheit.view?lerneinheitId=147945&semkez=2021W&ansicht=LEHRVERANSTALTUNGEN&lang=en",
    years: "2021",
    role: "Teaching assistant",
    instructor: "Florian Dörfler",
  },
  {
    course: "Linear Algebra",
    years: "2020",
    role: "Teaching assistant",
    notes: "I assisted with this course in Udine.",
  },
];

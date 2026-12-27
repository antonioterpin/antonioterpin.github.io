export interface Publication {
  legacyId?: string;
  title: string;
  authors: string[];
  year?: number;
  venue: string;
  oral?: boolean;
  arxiv?: string;
  doi?: string;
  website?: string;
  websiteLabel?: string;
  code?: string[];
  video?: string;
  teaser?: string;
}

// Only the links used by the teaching page and old research bookmarks live here.
export const flowLinks = {
  "skill-acquisition": "https://activefluidcontrol.com/research#skill-acquisition",
  "art-of-piv": "https://arxiv.org/abs/2610.41304",
  "piv-admm": "https://activefluidcontrol.com/research#piv-admm",
  synthpix: "https://activefluidcontrol.com/research#synthpix",
  "flow-gym": "https://activefluidcontrol.com/research#flow-gym",
};

// Keys double as permanent fragment IDs. Within each year, follow the CV order.
export const publications = {
  "cooperative-marl": {
    title: "A Separation Principle for Cooperative Multi-Agent Reinforcement Learning",
    authors: ["L. Pezzetti", "N. Lanzetti", "A. Terpin", "F. Dörfler", "G. Ramponi"],
    year: 2026,
    venue: "NeurIPS",
    arxiv: "https://arxiv.org/abs/2611.09644",
    code: ["https://github.com/lucia-pezzetti/SALT"],
    teaser:
      "We study agents with decoupled stochastic dynamics and a shared population objective. We show that an optimal transport problem, using the cost of reaching a target for one agent, gives an upper bound on the population cost-to-go. This leads to algorithms that learn a target-conditioned policy for a single agent and use optimal transport to assign targets across a fleet.",
  },
  "ferrofluid": {
    title: "Ferrofluid Shape Control with Deep Reinforcement Learning",
    authors: ["A. Czubarow", "A. Terpin", "R. D’Andrea"],
    year: 2026,
    venue: "Preprint",
    arxiv: "https://arxiv.org/abs/2611.25232",
    teaser:
      "We study how to steer a moving drop of ferrofluid through prescribed shapes using one fixed electromagnet. With DreamerV3, we learn a model of the fluid dynamics from physical experiments and train policies that adjust the current using visual feedback. We reward improvements in the best silhouette overlap averaged over a few frames. Across 20 targets, all 60 trained policies improved on the mean score of untrained policies for their target. We also measure how often and how quickly the drop reaches each shape and how long it stays near its best match.",
  },
  "million-robots": {
    title: "Contact-based optimization for collision-free motion planning for a million robots",
    authors: ["J. Kamm*", "A. Terpin*", "R. D’Andrea"],
    year: 2026,
    venue: "Preprint",
    arxiv: "https://arxiv.org/abs/2610.41548",
    teaser:
      "We plan trajectories by focusing on the instants when two robots reach their minimum allowed distance. Starting from unconstrained paths, we add contacts where separation constraints are violated and jointly optimize their timing and states. This lets us plan continuous trajectories for fleets of up to a million simulated robots.",
  },
  "two-robots": {
    title: "A complete analytical characterization of optimal collision-free motion for two robots",
    authors: ["J. Kamm*", "A. Terpin*", "R. D’Andrea"],
    year: 2026,
    venue: "Preprint",
    arxiv: "https://arxiv.org/abs/2610.41558",
    teaser:
      "We consider two robots that start and end at rest, with acceleration as the control input. We characterize the paths that minimize integrated squared acceleration while maintaining a minimum distance. Eight families of contact patterns describe the optimal trajectories, and we identify which family applies for each choice of endpoints.",
  },
  "pinet": {
    title: "Pinet: Optimizing hard-constrained neural networks with orthogonal projection layers",
    authors: ["P. D. Grontas*", "A. Terpin*", "E. C. Balta", "R. D’Andrea", "J. Lygeros"],
    year: 2026,
    venue: "ICLR",
    oral: true,
    arxiv: "https://arxiv.org/abs/2508.10480",
    code: ["https://github.com/antonioterpin/pinet"],
    teaser:
      "We introduce an output layer for neural networks that ensures satisfaction of convex constraints. Our approach, Πnet, leverages operator splitting for rapid and reliable projections in the forward pass, and the implicit function theorem for backpropagation. We deploy Πnet as a feasible-by-design optimization proxy for parametric constrained optimization problems and obtain modest-accuracy solutions faster than traditional solvers when solving a single problem, and significantly faster for a batch of problems. We surpass state-of-the-art learning approaches by orders of magnitude in terms of training time, solution quality, and robustness to hyperparameter tuning, while maintaining similar inference times. Finally, we tackle multi-vehicle motion planning with non-convex trajectory preferences and provide Πnet as a GPU-ready package implemented in JAX.",
  },
  "stationary-lqg": {
    legacyId: "dr-lqg",
    title: "Distributionally Robust Linear Quadratic Gaussian Regulator with Stationary Distributions",
    authors: ["A. Schöbi", "N. Lanzetti", "F. Dörfler", "R. D’Andrea", "A. Terpin"],
    year: 2026,
    venue: "IEEE Control Systems Letters 10, 2419–2424",
    arxiv: "https://arxiv.org/abs/2410.22826",
    doi: "https://doi.org/10.1109/LCSYS.2026.3710803",
    website: "https://alain.schoebi.ch/dr-lqg/presentation/",
    websiteLabel: "Animated slides",
    code: ["https://github.com/alainschoebi/dr-lqg"],
    teaser:
      "We study linear quadratic regulation when the distributions of process and measurement noise are uncertain. We assume independent, stationary noise with distributions in Wasserstein balls around Gaussian reference laws. Under these assumptions, the robust control problem admits an optimal linear policy.",
  },
  "floating-robots": {
    title: "Motion planning for hundreds of floating robots",
    authors: ["J. Kamm*", "A. Terpin*", "R. D’Andrea", "A. Ramachandran"],
    year: 2026,
    venue: "IROS",
    arxiv: "https://arxiv.org/abs/2606.09620",
    website: "https://wayofwater.ethz.ch/research/",
    websiteLabel: "Way of Water",
    teaser:
      "We plan collision-free trajectories between keyframes for fleets of floating robots. We evaluate how the planner scales in simulation and use it to choreograph 24 robots on Lake Zurich as part of Way of Water.",
  },
  "gradient-flow-sdes": {
    title: "Gradient-Flow SDEs Have Unique Transient Population Dynamics",
    authors: ["V. Guan", "J. Janssen", "N. Lanzetti", "A. Terpin", "G. Schiebinger", "E. Robeva"],
    year: 2026,
    venue: "AISTATS",
    arxiv: "https://arxiv.org/abs/2505.21770",
    code: ["https://github.com/guanton/identifying-gradient-flow-sdes"],
    website: "https://virtual.aistats.org/virtual/2026/poster/13488",
    websiteLabel: "Poster",
    teaser:
      "Identifying the drift and diffusion of an SDE from its population dynamics is a notoriously challenging task. Researchers in machine learning and single-cell biology have only been able to prove a partial identifiability result: for potential-driven SDEs, the gradient-flow drift can be identified from temporal marginals if the Brownian diffusivity is already known. Existing methods therefore assume that the diffusivity is known a priori, despite it being unknown in practice. We dispel the need for this assumption by providing a complete characterization of identifiability: the gradient-flow drift and Brownian diffusivity are jointly identifiable from temporal marginals if and only if the process is observed outside of equilibrium. Given this fundamental result, we propose nn-APPEX, the first Schrödinger Bridge-based inference method that can simultaneously learn the drift and diffusion of a gradient-flow SDE solely from observed marginals. Extensive experiments show that nn-APPEX's ability to adjust its diffusion estimate enables accurate inference, while previous Schrödinger Bridge methods obtain biased drift estimates due to their assumed, and likely incorrect, diffusion.",
  },
  "inverted-pendulum": {
    title: "Can we stabilize an inverted pendulum with feedback from a time-of-flight camera?",
    authors: ["A. Czubarow", "A. Terpin", "R. D’Andrea"],
    year: 2026,
    venue: "Preprint",
    arxiv: "https://arxiv.org/abs/2606.09237v1",
    teaser:
      "We test whether an inexpensive depth camera provides sufficiently fast and accurate feedback to balance a cart-mounted inverted pendulum. We estimate the pendulum angle from low-resolution depth measurements and use those estimates to stabilize it in physical experiments.",
  },
  "energy-matching": {
    title: "Energy Matching: Unifying Flow Matching and Energy-Based Models for Generative Modeling",
    authors:
      ["M. Balcerak", "T. Amiranashvili", "A. Terpin", "S. Shit", "L. Bogensperger", "S. Kaltenbach", "P. Koumoutsakos", "B. Menze"],
    year: 2025,
    venue: "NeurIPS",
    arxiv: "https://arxiv.org/abs/2504.10612",
    code: ["https://github.com/m1balcerak/EnergyMatching"],
    video: "https://www.youtube.com/watch?v=Cpz80HdEiPA",
    teaser:
      "Current state-of-the-art generative models map noise to data distributions by matching flows or scores. A key limitation of these models is their inability to readily integrate available partial observations and additional priors. In contrast, energy-based models (EBMs) address this by incorporating corresponding scalar energy terms. Here, we propose Energy Matching, a framework that endows flow-based approaches with the flexibility of EBMs. Far from the data manifold, samples move from noise to data along irrotational, optimal transport paths. As they approach the data manifold, an entropic energy term guides the system into a Boltzmann equilibrium distribution, explicitly capturing the underlying likelihood structure of the data. We parameterize these dynamics with a single time-independent scalar field, which serves as both a powerful generator and a flexible prior for effective regularization of inverse problems. The present method substantially outperforms existing EBMs on CIFAR-10 and ImageNet generation in terms of fidelity, while retaining simulation-free training of transport-based approaches away from the data manifold. Furthermore, we leverage the flexibility of the method to introduce an interaction energy that supports the exploration of diverse modes, which we demonstrate in a controlled protein generation setting. This approach learns a scalar potential energy, without time conditioning, auxiliary generators, or additional networks, marking a significant departure from recent EBM methods. We believe this simplified yet rigorous formulation significantly advances EBMs capabilities and paves the way for their wider adoption in generative modeling in diverse domains.",
  },
  "jkonet-star": {
    title: "Learning Diffusion at Lightspeed",
    authors: ["A. Terpin", "N. Lanzetti", "M. Gadea", "F. Dörfler"],
    year: 2024,
    venue: "NeurIPS",
    oral: true,
    arxiv: "https://arxiv.org/abs/2406.12616",
    website: "https://jkonet-star.readthedocs.io/en/latest/",
    websiteLabel: "Docs",
    code: ["https://github.com/antonioterpin/jkonet-star"],
    video: "https://neurips.cc/virtual/2024/oral/97944",
    teaser:
      "Diffusion regulates numerous natural processes and the dynamics of many successful generative models. Existing models to learn the diffusion terms from observational data rely on complex bilevel optimization problems and model only the drift of the system. We propose a new simple model, JKOnet*, which bypasses the complexity of existing architectures while presenting significantly enhanced representational capabilities: JKOnet* recovers the potential, interaction, and internal energy components of the underlying diffusion process. JKOnet* minimizes a simple quadratic loss and outperforms other baselines in terms of sample efficiency, computational complexity, and accuracy. Additionally, JKOnet* provides a closed-form optimal solution for linearly parametrized functionals, and, when applied to predict the evolution of cellular processes from real-world data, it achieves state-of-the-art accuracy at a fraction of the computational cost of all existing methods. Our methodology is based on the interpretation of diffusion processes as energy-minimizing trajectories in the probability space via the so-called JKO scheme, which we study via its first-order optimality conditions.",
  },
  "dp-probability-spaces": {
    title: "Dynamic Programming in Probability Spaces via Optimal Transport",
    authors: ["A. Terpin*", "N. Lanzetti*", "F. Dörfler"],
    year: 2024,
    venue: "SIAM Journal on Control and Optimization 62(2), 1183–1206",
    arxiv: "https://arxiv.org/abs/2302.13550",
    doi: "https://doi.org/10.1137/23M1560902",
    video: "https://youtu.be/FXvsDCt4pjQ",
    teaser:
      "We study discrete-time finite-horizon optimal control problems in probability spaces, whereby the state of the system is a probability measure. We show that, in many instances, the solution of dynamic programming in probability spaces results from two ingredients: (i) the solution of dynamic programming in the \"ground space\" (i.e., the space on which the probability measures live) and (ii) the solution of an optimal transport problem. From a multi-agent control perspective, a separation principle holds: the \"low-level control of the agents of the fleet\" (how does one reach the destination?) and \"fleet-level control\" (who goes where?) are decoupled.",
  },
  "variational-analysis-wasserstein": {
    title: "Variational Analysis in the Wasserstein Space",
    authors: ["N. Lanzetti*", "A. Terpin*", "F. Dörfler"],
    year: 2024,
    venue: "Preprint",
    arxiv: "https://arxiv.org/abs/2406.10676",
    website: "/projects/variational-analysis-wasserstein/",
    teaser:
      "We study optimization problems whereby the optimization variable is a probability measure. Since the probability space is not a vector space, many classical and powerful methods for optimization (e.g., gradients) are of little help. Thus, one typically resorts to the abstract machinery of infinite-dimensional analysis or other ad-hoc methodologies, not tailored to the probability space, which however involve projections or rely on convexity-type assumptions. We believe instead that these problems call for a comprehensive methodological framework for calculus in probability spaces. In this work, we combine ideas from optimal transport, variational analysis, and Wasserstein gradient flows to equip the Wasserstein space (i.e., the space of probability measures endowed with the Wasserstein distance) with a variational structure, both by combining and extending existing results and introducing novel tools. Our theoretical analysis culminates in very general necessary optimality conditions for optimality. Notably, our conditions (i) resemble the rationales of Euclidean spaces, such as the Karush–Kuhn–Tucker and Lagrange conditions, (ii) are intuitive, informative, and easy to study, and (iii) yield closed-form solutions or can be used to design computationally attractive algorithms. We believe this framework lays the foundation for new algorithmic and theoretical advancements in the study of optimization problems in probability spaces, which we exemplify with numerous case studies and applications to machine learning, drug discovery, and distributionally robust optimization.",
  },
  "ot-trpo": {
    title:
      "Trust Region Policy Optimization with Optimal Transport Discrepancies: Duality and Algorithm for Continuous Actions",
    authors: ["A. Terpin*", "N. Lanzetti*", "B. Yardim", "F. Dörfler", "G. Ramponi"],
    year: 2022,
    venue: "NeurIPS",
    arxiv: "https://arxiv.org/abs/2210.11137",
    code: ["https://github.com/nicolaslanzetti/optimal-transport-trust-region-policy-optimization"],
    video: "https://nicolaslanzetti.github.io/files/conferences/NeurIPS2022/lightboard.mp4",
    teaser:
      "Policy Optimization (PO) algorithms have been proven particularly suited to handle the high-dimensionality of real-world continuous control tasks. In this context, Trust Region Policy Optimization methods represent a popular approach to stabilize the policy updates. These usually rely on the Kullback–Leibler (KL) divergence to limit the change in the policy. The Wasserstein distance represents a natural alternative, in place of the KL divergence, to define trust regions or to regularize the objective function. However, state-of-the-art works either resort to its approximations or do not provide an algorithm for continuous state-action spaces, reducing the applicability of the method. In this paper, we explore optimal transport discrepancies (which include the Wasserstein distance) to define trust regions, and we propose a novel algorithm, Optimal Transport Trust Region Policy Optimization (OT-TRPO), for continuous state-action spaces. We circumvent the infinite-dimensional optimization problem for PO by providing a one-dimensional dual reformulation for which strong duality holds. We then analytically derive the optimal policy update given the solution of the dual problem. This way, we bypass the computation of optimal transport costs and of optimal transport maps, which we implicitly characterize by solving the dual formulation. Finally, we provide an experimental evaluation of our approach across various control tasks. Our results show that optimal transport discrepancies can offer an advantage over state-of-the-art approaches.",
  },
  "feedback-optimization-swarm": {
    title: "Distributed Feedback Optimisation for Robotic Coordination",
    authors: ["A. Terpin", "S. Fricker", "M. Perez", "M. Hudoba de Badyn", "F. Dörfler"],
    year: 2022,
    venue: "American Control Conference (ACC)",
    arxiv: "https://arxiv.org/abs/2109.14486",
    code: ["https://github.com/antonioterpin/feedback-optimization-swarm-robotics"],
    teaser:
      "Feedback optimisation is an emerging technique aiming at steering a system to an optimal steady state for a given objective function. We show that it is possible to employ this control strategy in a distributed manner. Moreover, we prove asymptotic convergence to the set of optimal configurations. To this scope, we show that exponential stability is needed only for the portion of the state that affects the objective function. This is showcased by driving a swarm of agents towards a target location while maintaining a target formation. Finally, we provide a sufficient condition on the topological structure of the specified formation to guarantee convergence of the swarm in formation around the target location.",
  },
} satisfies Record<string, Publication>;

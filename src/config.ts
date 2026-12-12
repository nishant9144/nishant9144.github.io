export const siteConfig = {
  name: "Nishant Kumar",
  title: "Systems & Infrastructure Engineer",
  description:
    "Portfolio of Nishant Kumar: B.Tech CSE at IIT Delhi (2027), ex-SDE intern at Flipkart, with merged open-source fixes in FRRouting, QuantLib, IronCalc and uutils/coreutils.",
  accentColor: "#0f6e56",
  social: {
    email: "nishant9144@gmail.com",
    linkedin: "https://www.linkedin.com/in/nishant-kumar-771b062a5",
    github: "https://github.com/nishant9144",
  },
  aboutMe:
    "I'm a final-year Computer Science student at IIT Delhi who likes making software fast and correct: OS internals, networking, parallel programs, and the tooling around them. I've had 8 pull requests merged into open-source projects, including FRRouting (backported to 5 stable releases), the Rust rewrite of GNU coreutils, IronCalc and QuantLib. Last summer I was an SDE intern at Flipkart, building release gates that stop API-breaking builds during canary rollouts. Lately I've been going deep on machine learning, from neural networks written from scratch in NumPy to extreme sparsification of deep CNNs. I'm open to full-time roles from July 2027.",
  skills: [
    "C++",
    "C",
    "Rust",
    "Python",
    "Java",
    "Node.js",
    "MongoDB",
    "Linux",
    "Multithreading",
    "Networking",
    "PyTorch",
    "NumPy",
    "CUDA",
    "Docker",
    "Kubernetes",
    "Git",
  ],
  projects: [
    {
      name: "Low-Latency Parallel Order Book",
      description:
        "Lock-free, symbol-sharded market-data engine: a bit-stuffed 64-bit packet decoder feeding per-symbol L2 order books, parallelised across symbols so shards never synchronise. ~83 ns p50 per packet and a 3.74x speedup on 4 cores.",
      link: "https://github.com/nishant9144/Order-book",
      skills: ["C++20", "OpenMP"],
    },
    {
      name: "BonVoyage API",
      description:
        "REST API for a group trip-planning app. Plans the best order to visit places using traffic-aware travel times and opening hours from Google Maps: an exact branch-and-bound search returns the top 5 itineraries in milliseconds. Also handles trip chat and expense splitting, with JWT auth.",
      link: "https://github.com/nishant9144/bonvoyage-api",
      skills: ["Node.js", "Express", "MongoDB", "Google Maps API"],
    },
    {
      name: "Maximum-Margin Sparse Neural Networks",
      description:
        "Sparsified a 24.4M-weight InceptionV3 gender classifier to 1,364 non-zero weights (0.0056%) at 97.53% accuracy, using BatchNorm-aware SVM shrinkage, zero-channel cascades and distillation. The NumPy version of the training algorithm matches the reference weights exactly.",
      link: "https://github.com/nishant9144/COL774_A4_2",
      skills: ["PyTorch", "NumPy"],
    },
    {
      name: "Neural Networks from Scratch",
      description:
        "Feed-forward networks in pure NumPy for spoken-language identification: backpropagation, 3 losses, 3 activations and 4 optimizers with no autograd. All 7 reference configurations reproduced bit-exactly (99 weight matrices).",
      link: "https://github.com/nishant9144/COL774_A2_1",
      skills: ["Python", "NumPy"],
    },
    {
      name: "Reliable UDP + CUBIC Congestion Control",
      description:
        "TCP-style reliability over raw UDP with sliding window, SACKs, fast retransmit and RFC 6298 adaptive RTO, plus a CUBIC congestion controller tested on Mininet. ~0.99 Jain fairness between equal-RTT flows.",
      link: "https://github.com/nishant9144/UDP-reliability-and-congestion-control",
      skills: ["Python", "Mininet"],
    },
    {
      name: "GodSheet",
      description:
        "Vim-inspired terminal spreadsheet with formulas, undo/redo, macros and dependency graphs. The Rust rewrite recalculates 45x faster and uses 8x less memory than the C original.",
      link: "https://github.com/nishant9144/GodSheet-Here-we-go-again",
      skills: ["Rust", "C"],
    },
    {
      name: "GPU Point-Cloud Processing",
      description:
        "Local histogram equalisation on 3D point clouds with exact KNN (KD-tree), voxel-grid approximate KNN and K-Means on the GPU.",
      link: "https://github.com/nishant9144/Parallel-Prog-in-CUDA-and-OpenMP",
      skills: ["CUDA", "OpenMP"],
    },
    {
      name: "SDN and Routing",
      description:
        "Ryu/OpenFlow controllers from a learning switch to L3 shortest-path routing with link-failure recovery, compared against OSPF.",
      link: "https://github.com/nishant9144/SDN-and-Routing",
      skills: ["Python", "Ryu", "Mininet"],
    },
    {
      name: "RISC-V Pipeline Simulator",
      description:
        "Cycle-level 5-stage RV32I pipeline simulator with a forwarding unit, load-use stalls and per-cycle pipeline diagrams.",
      link: "https://github.com/nishant9144/Processor-Simulator",
      skills: ["C++"],
    },
  ],
  experience: [
    {
      company: "Flipkart",
      title: "Software Development Engineer Intern, Video Commerce",
      dateRange: "May 2026 - Jul 2026",
      bullets: [
        "Built an automated candidate-vs-baseline API regression suite (Java, REST Assured, TestNG) for the Content Federator and Live-streams backend services",
        "Designed a dual comparison engine, leaf-level response diffing plus schema matching, that flags real contract regressions while ignoring dynamic fields",
        "Wired it into the CD pipeline with Argo Rollouts and Helm, so a build that breaks an API contract is stopped during canary analysis",
      ],
    },
    {
      company: "Open Source",
      title: "Contributor: 8 pull requests merged across 4 projects",
      dateRange: "Ongoing",
      bullets: [
        "FRRouting (C): fixed bgpd naming every BGP instance's work queue \"process_queue (null)\" and passing NULL to a format string; backported to 5 stable releases (#24407)",
        "uutils/coreutils (Rust): closed a symlink-swap race in du with O_NOFOLLOW (#16321), kept permissions and ACLs on cross-device mv (#16222), fixed dd on output FIFOs (#16225); a 45x faster mv (#16274) is in review",
        "IronCalc (Rust): stopped exported .xlsx files from triggering Excel's repair prompt (#1720), fixed a panic on unevaluated formulas (#1757), and matched Excel's BASE limit at 2^53 (#1691)",
        "QuantLib (C++): fixed theta and vanna in BachelierCalculator (#3080)",
      ],
    },
  ],
  education: [
    {
      school: "Indian Institute of Technology Delhi",
      degree: "B.Tech in Computer Science and Engineering (CGPA 8.14/10)",
      dateRange: "2023 - 2027",
      achievements: [
        "JEE Advanced 2023: All India Rank 584 of 150,000+; JEE Main: AIR 638 (99.95 percentile)",
        "Codeforces Expert (max rating 1695) and 3-star on CodeChef",
        "NSEP 2023: top 1% nationwide; KVPY 2021: All India Rank 1275",
        "Coursework: Machine Learning, Operating Systems, Computer Networks, Parallel Programming, Computer Architecture, Algorithms",
      ],
    },
  ],
};

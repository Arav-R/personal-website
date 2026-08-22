export type ProfileLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type MediaAsset = {
  src?: string;
  alt: string;
  placeholder: string;
  recommendedSize: string;
  width: number;
  height: number;
  fit?: "cover" | "contain";
};

export type ExperienceItem = {
  title: string;
  organization: string;
  role: string;
  category: "Internship" | "Research";
  dates: string;
  location: string;
  summary: string;
  outcomes: string[];
  technologies: string[];
  href?: string;
  media: MediaAsset;
  additionalMedia?: MediaAsset[];
};

export type ProjectItem = {
  title: string;
  organization: string;
  category: "Engineering project";
  dates: string;
  summary: string;
  outcomes: string[];
  technologies: string[];
  href?: string;
  media: MediaAsset;
};

export type CompactItem = {
  title: string;
  role: string;
  dates: string;
  description: string;
  href?: string;
};

export type UpdateItem = {
  date: string;
  text: string;
};

export type FeaturedSystem = {
  number: string;
  context: string;
  title: string;
  challenge: string;
  built: string;
  result: string;
  technologies: string[];
  media: MediaAsset;
};

export type ActivityItem = {
  title: string;
  role: string;
  dates: string;
  summary: string;
  details?: string[];
  technologies?: string[];
  media?: MediaAsset;
};

export const profile = {
  name: "Arav Rawat",
  email: "aravrawat@utexas.edu",
  introduction: [
    "I'm an undergraduate at the University of Texas at Austin studying computer science and mathematics, with a minor in robotics.",
    "I'm interested in systems, embedded software, robotics, and applied machine learning. I've worked on performance systems, spacecraft flight software, robotics research, and engineering projects.",
  ],
  education: "B.S. Computer Science, B.S. Mathematics · Robotics minor · May 2028",
  photo: {
    src: "/images/photos/arav-yosemite.jpg",
    alt: "Arav Rawat at Yosemite Valley",
    placeholder: "Profile photo",
    recommendedSize: "Square, at least 800 × 800 px",
    width: 1280,
    height: 960,
  } satisfies MediaAsset,
  links: [
    {
      label: "Email",
      href: "mailto:aravrawat@utexas.edu",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/arav-rawat/",
      external: true,
    },
    {
      label: "Résumé",
      href: "/resume/arav-rawat-resume.pdf",
    },
  ] satisfies ProfileLink[],
};

export const updates: UpdateItem[] = [
  {
    date: "Summer 2026",
    text: "Joined Google's Pixel performance team as a software engineering intern.",
  },
  {
    date: "Spring 2026",
    text: "Worked on spacecraft flight software and telemetry at Apex Space.",
  },
  {
    date: "2025–present",
    text: "Building robotics systems with the HeRo Lab and Texas Rocket Engineering Lab.",
  },
];

export const experiences: ExperienceItem[] = [
  {
    title: "Pixel performance engineering",
    organization: "Google",
    role: "Software Engineering Intern, Pixel performance team",
    category: "Internship",
    dates: "Summer 2026",
    location: "Mountain View, CA",
    summary:
      "Worked on Android and Pixel performance infrastructure used to understand frame workloads and tune power allocation.",
    outcomes: [
      "Built a Timeline API connecting Android Graphics with Pixel's Power HAL to expose frame timings and thread mappings.",
      "Improved CPU/GPU duration-estimate accuracy by 12% and increased gaming FPS per watt by 5% through adaptive power allocation.",
      "Reduced CPU cycles by 28% and instructions executed by 31% by caching system calls in the Power HAL.",
    ],
    technologies: ["C++", "Android", "Power HAL", "performance systems"],
    media: {
      src: "/images/photos/google-san-francisco.jpg",
      alt: "Google San Francisco office sign with the Bay Bridge behind it",
      placeholder: "Pixel performance diagram",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1280,
      height: 960,
    },
  },
  {
    title: "Spacecraft flight software and telemetry",
    organization: "Apex Space",
    role: "Flight Software Intern",
    category: "Internship",
    dates: "Spring 2026",
    location: "Los Angeles, CA",
    summary:
      "Developed embedded flight-software and telemetry systems across spacecraft flight nodes and supporting hardware.",
    outcomes: [
      "Created NASA C-based cFS applications for shell commands, file operations, and health information.",
      "Expanded storage capacity through FPGA and Yocto Linux changes and built a 10 GB/s back-orbit telemetry pipeline.",
      "Designed a C++ FreeRTOS black-box task for boot-log capture and supported radiation and thermal testing across multiple subsystems.",
    ],
    technologies: ["C", "C++", "NASA cFS", "FreeRTOS", "Yocto Linux", "FPGA"],
    media: {
      src: "/images/photos/apex-cleanroom.jpg",
      alt: "Arav working with spacecraft hardware in an Apex cleanroom",
      placeholder: "Spacecraft or flight-hardware photo",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1350,
      height: 1800,
    },
    additionalMedia: [
      {
        src: "/images/photos/apex-spacecraft-launch.jpg",
        alt: "Apex Nova-1 integrated with spacecraft for launch",
        placeholder: "Apex spacecraft launch photo",
        recommendedSize: "Portrait, at least 1000 × 1200 px",
        width: 1084,
        height: 1200,
      },
    ],
  },
  {
    title: "High-frequency power-system monitoring",
    organization: "MIT Lincoln Laboratory",
    role: "Software & Embedded Engineering Intern, Group 47 Energy Systems",
    category: "Internship",
    dates: "Summer 2025",
    location: "Boston, MA",
    summary:
      "Built data infrastructure for monitoring and analyzing power systems at high frequency.",
    outcomes: [
      "Developed a multithreaded C++ pipeline backed by AWS and PostgreSQL, with Grafana for monitoring.",
      "Increased throughput from 1 Hz to 1 MHz using lossless compression that reduced data size by 90%.",
    ],
    technologies: ["C++", "AWS", "PostgreSQL", "Grafana", "multithreading"],
    media: {
      src: "/images/sourced/mit-lincoln-laboratory-logo.svg",
      alt: "MIT Lincoln Laboratory wordmark",
      placeholder: "Monitoring pipeline or dashboard",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 512,
      height: 53,
      fit: "contain",
    },
  },
  {
    title: "Time-series anomaly-detection evaluation",
    organization: "Applied Research Laboratories",
    role: "Machine Learning Intern, Signal and Information Sciences Lab",
    category: "Research",
    dates: "Fall 2025",
    location: "Austin, TX",
    summary:
      "Developed and evaluated machine-learning pipelines for anomaly detection in time-series network data.",
    outcomes: [
      "Built PyTorch anomaly-detection pipelines for time-series data.",
      "Created a test harness covering precision, recall, F1, and ROC-AUC for time-series foundation models.",
    ],
    technologies: ["Python", "PyTorch", "time-series ML", "model evaluation"],
    media: {
      src: "/images/sourced/ut-austin-logo.svg",
      alt: "University of Texas at Austin wordmark for Applied Research Laboratories",
      placeholder: "Anomaly-detection visualization",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 350,
      height: 100,
      fit: "contain",
    },
  },
  {
    title: "Surgical-robot interfaces and speech control",
    organization: "Human-Enabled Robotic Technology Laboratory",
    role: "Robotics Research Assistant",
    category: "Research",
    dates: "Jan. 2025–present",
    location: "Austin, TX",
    summary:
      "Developed interfaces that help operators align and control the dVRK surgical robot.",
    outcomes: [
      "Built an OpenGL and ROS heads-up display that reduced robot-alignment time by 40%.",
      "Developed a machine-learning speech classifier that translates spoken words into robot actions.",
    ],
    technologies: ["C++", "OpenGL", "ROS", "machine learning", "dVRK"],
    media: {
      src: "/images/photos/hero-lab-dvrk.jpg",
      alt: "Da Vinci Research Kit surgical robot and electronics workbench",
      placeholder: "dVRK robot or HUD image",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1280,
      height: 960,
    },
  },
  {
    title: "LLM testing tools",
    organization: "Pharmesol",
    role: "Software Engineering Intern",
    category: "Internship",
    dates: "Summer 2024",
    location: "New York, NY",
    summary:
      "Built a testing tool for a pharmacy conversational assistant using real conversation transcripts.",
    outcomes: [
      "Used OpenAI APIs to automate transcript-based testing and improved testing speed by 70%.",
    ],
    technologies: ["Python", "OpenAI APIs", "LLM evaluation"],
    media: {
      src: "/images/sourced/pharmesol-preview.png",
      alt: "Pharmesol AI pharmacy agent product preview",
      placeholder: "LLM evaluation interface",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1200,
      height: 630,
    },
  },
  {
    title: "Real-time news platform",
    organization: "BeatNews AI",
    role: "Software Engineering Intern, part-time",
    category: "Internship",
    dates: "Summer 2025",
    location: "Austin, TX · Remote",
    summary:
      "Worked on a Next.js news aggregation product, including feeds, authentication, administrative tools, and notification infrastructure.",
    outcomes: [],
    technologies: ["Next.js", "MongoDB", "NextAuth.js", "REST APIs"],
    media: {
      src: "/images/sourced/beatnews-logo.jpg",
      alt: "BeatNews company wordmark",
      placeholder: "BeatNews product screenshot",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1024,
      height: 705,
    },
  },
  {
    title: "Avionics prototypes",
    organization: "Exolambda",
    role: "Embedded Systems Intern",
    category: "Internship",
    dates: "Summer 2023",
    location: "Garland, TX",
    summary:
      "Built aerospace communications and motion-control prototypes using embedded networking, stepper motors, inverse kinematics, and AprilTags.",
    outcomes: [],
    technologies: ["Embedded systems", "REST", "CoAP", "AprilTags"],
    media: {
      src: "/images/photos/robotics-prototype-purple.jpg",
      alt: "Embedded robotics prototype with exposed electronics and wiring",
      placeholder: "Avionics prototype photo",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1350,
      height: 1800,
    },
  },
];

export const projects: ProjectItem[] = [
  {
    title: "Rocket safety and ground-control systems",
    organization: "Texas Rocket Engineering Lab",
    category: "Engineering project",
    dates: "Aug. 2025–present",
    summary:
      "Working across flight safety, telemetry visualization, and ground-control infrastructure for a student-built rocket.",
    outcomes: [
      "Implemented a C++ abort controller that monitors sensor timeouts, liftoff, and engine anomalies.",
      "Building a React, TypeScript, and Next.js dashboard for real-time telemetry streaming, visualization, and recording.",
      "Developing a Rust ground-control backend using ZeroMQ and FlatBuffers for 100 kHz data recording.",
    ],
    technologies: [
      "C++",
      "Rust",
      "React",
      "TypeScript",
      "Next.js",
      "ZeroMQ",
      "FlatBuffers",
    ],
    media: {
      src: "/images/sourced/trel-workshop.jpg",
      alt: "Texas Rocket Engineering Lab students working on a carbon-fiber rocket body",
      placeholder: "Rocket or telemetry dashboard",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 2560,
      height: 1707,
    },
  },
  {
    title: "Autonomous sentry robot",
    organization: "UT RoboMasters",
    category: "Engineering project",
    dates: "2024–2025",
    summary:
      "Developed perception and navigation software for an autonomous competition robot.",
    outcomes: [
      "Led C++ computer-vision pipelines for armor-plate detection, tracking, and targeting.",
      "Integrated SLAM, path planning, and ROS 2 deployment on a Jetson Orin Nano.",
    ],
    technologies: ["C++", "OpenCV", "YOLOv5", "ROS 2", "SLAM", "Docker"],
    media: {
      src: "/images/photos/robotics-prototype-black.jpg",
      alt: "Student-built robotics prototype with exposed controller hardware",
      placeholder: "RoboMasters robot or vision view",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1350,
      height: 1800,
    },
  },
  {
    title: "Surgical-robot operator interface",
    organization: "HeRo Lab · UT Austin",
    category: "Engineering project",
    dates: "2025–present",
    summary:
      "Built operator-interface tools for alignment and control of the da Vinci Research Kit.",
    outcomes: [
      "Developed an OpenGL and ROS heads-up display for real-time 3D alignment feedback.",
      "Implemented speech classification for selecting robot actions through the interface.",
    ],
    technologies: ["C++", "OpenGL", "ROS", "machine learning", "dVRK"],
    media: experiences[4].media,
  },
];

export const leadership: CompactItem[] = [
  {
    title: "FTC & BEST Robotics",
    role: "Mentor, founder, and former captain",
    dates: "2021–present",
    description:
      "Three-time Texas winner and two-time world championship qualifier; now mentoring student teams.",
  },
  {
    title: "Let's Learn Robotics",
    role: "Founder",
    dates: "2022–2024",
    description:
      "Started a robotics education program at a local library for underserved students.",
  },
];

export const featuredSystems: FeaturedSystem[] = [
  {
    number: "01",
    context: "Texas Rocket Engineering Lab",
    title: "Rocket safety and ground control",
    challenge:
      "Monitor sensor timeouts, liftoff state, and engine anomalies as part of a student-built launch system.",
    built:
      "A C++ abort controller, a React and TypeScript telemetry interface, and a Rust ground-control backend using ZeroMQ and FlatBuffers.",
    result:
      "A system designed for real-time streaming and 100 kHz recording across flight safety and ground operations.",
    technologies: ["C++", "Rust", "React", "Next.js", "ZeroMQ", "FlatBuffers"],
    media: projects[0].media,
  },
  {
    number: "02",
    context: "HeRo Lab · UT Austin",
    title: "Interfaces for surgical robotics",
    challenge:
      "Give dVRK operators clearer feedback while aligning the robot and a direct way to translate spoken commands into actions.",
    built:
      "An OpenGL and ROS heads-up display plus a machine-learning speech classifier for robot commands.",
    result:
      "The alignment interface reduced robot-alignment time by 40% in the lab workflow.",
    technologies: ["C++", "OpenGL", "ROS", "machine learning", "dVRK"],
    media: experiences[4].media,
  },
  {
    number: "03",
    context: "MIT Lincoln Laboratory",
    title: "Monitoring at six orders of magnitude",
    challenge:
      "Scale a power-system monitoring pipeline from low-frequency sampling to high-rate analysis without losing the data needed by operators.",
    built:
      "A multithreaded C++ pipeline backed by AWS and PostgreSQL, with Grafana for monitoring and lossless compression for transport.",
    result:
      "Increased throughput from 1 Hz to 1 MHz while reducing data size by 90% with lossless compression.",
    technologies: ["C++", "AWS", "PostgreSQL", "Grafana", "multithreading"],
    media: experiences[2].media,
  },
];

export const personalMedia: MediaAsset[] = [
  {
    alt: "Arav mentoring a student robotics team",
    placeholder: "Robotics mentoring photo",
    recommendedSize: "Landscape, 1200 × 800 px",
    width: 1200,
    height: 800,
  },
  {
    src: "/images/photos/taekwondo-team.jpg",
    alt: "Arav and teammates holding a Texas flag after a taekwondo competition",
    placeholder: "Taekwondo photo",
    recommendedSize: "Landscape, 1200 × 800 px",
    width: 1280,
    height: 853,
  },
];

export const activities: ActivityItem[] = [
  {
    title: "Human-Enabled Robotic Technology Laboratory",
    role: "Robotics Research Assistant",
    dates: "2025–present",
    summary:
      "Developing operator interfaces and speech control for the da Vinci Research Kit at UT Austin.",
    details: [
      "OpenGL and ROS heads-up display for real-time alignment feedback",
      "Speech classification for selecting robot actions through the interface",
      "Research and testing on the lab's dVRK surgical-robot platform",
    ],
    technologies: ["C++", "OpenGL", "ROS", "machine learning", "dVRK"],
    media: experiences[4].media,
  },
  {
    title: "Texas Rocket Engineering Lab",
    role: "Ground and Flight Software · Front-end Lead",
    dates: "2025–present",
    summary:
      "Building software for rocket telemetry, ground operations, and flight safety across C++, Rust, React, and supporting services.",
    details: [
      "Telemetry dashboard for real-time streaming, visualization, and recording",
      "Flight-control and abort software with hardware-in-the-loop validation",
      "Ground-control backend using ZeroMQ and FlatBuffers",
    ],
    technologies: ["C++", "Rust", "React", "Next.js", "ZeroMQ", "FlatBuffers"],
    media: projects[0].media,
  },
  {
    title: "UT RoboMasters",
    role: "Sentry Lead",
    dates: "2024–2025",
    summary:
      "Led autonomous targeting work for a competition robot using computer vision, state-machine logic, SLAM, and ROS 2 on a Jetson Orin Nano.",
    technologies: ["C++", "OpenCV", "YOLOv5", "ROS 2", "SLAM"],
    media: projects[1].media,
  },
  {
    title: "BEST and FTC Robotics",
    role: "Founder, captain, software lead, and mentor",
    dates: "2019–present",
    summary:
      "Competed through high school and now mentor student teams. Teams reached the FTC world semifinals twice and won multiple Texas championships.",
    media: {
      alt: "Arav with a BEST or FTC robotics team",
      placeholder: "BEST or FTC team photo",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 1200,
      height: 800,
    },
  },
  {
    title: "Let’s Learn Robotics",
    role: "Founder",
    dates: "2022–2024",
    summary:
      "Started a library program where students learned to build and program robots.",
    media: personalMedia[0],
  },
  {
    title: "Visa Fintech Foundations",
    role: "Student Fellow",
    dates: "Fall 2025",
    summary:
      "One of 30 students selected for a seven-week program on payment systems, APIs, security, and applied fintech projects.",
    media: {
      src: "/images/sourced/visa-logo.svg",
      alt: "Visa wordmark",
      placeholder: "Visa fellowship or cohort photo",
      recommendedSize: "Landscape, 1200 × 800 px",
      width: 512,
      height: 166,
      fit: "contain",
    },
  },
];

export const taekwondo = {
  title: "Taekwondo",
  summary:
    "I started training in 2014 and earned a second-degree black belt. Competition has been a steady counterweight to engineering and school.",
  results: [
    "Gold · Collegiate 3v3 · 2025",
    "Gold · UT Rumble individual · 2025",
    "Silver · Nationals · 2022",
  ],
  media: personalMedia[1],
};

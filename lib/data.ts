export const siteConfig = {
  name: "Vilas CP",
  role: "Full-Stack Engineer",
  location: "Bengaluru, India",
  email: "vilaspgowda1000@gmail.com",
  github: "https://github.com/Vilas-cp",
  linkedin: "https://www.linkedin.com/in/vilas-c-p-45a362260/",
  twitter: "https://x.com/PgowdaVilas",
  bio: `Full-stack developer focused on building real-world applications. Experienced in React, Next.js, and modern web technologies, with a strong interest in system design and AI.`,
  bioLong: `I'm a full-stack developer with hands-on experience through internships and personal projects. I started my journey by exploring web development and gradually built skills across modern technologies like JavaScript, React, and backend systems.

During my internship, I worked on real-world applications, learning how to write clean, maintainable code and collaborate in a team environment. I'm particularly interested in building scalable applications and improving user experiences.

When I'm not coding, I enjoy learning new technologies, working on side projects, and continuously improving my problem-solving skills.`,
};

export const projects = [
  {
    slug: "macha-lang",
    title: "Macha Lang",
    tagline: "Kannada-Based Programming Language",
    description:
      "A programming language built using Kannada keywords and syntax, enabling native speakers to code in their own language.",
    longDescription: `Macha Lang is an experimental programming language designed to make coding more accessible to Kannada speakers. It replaces traditional English-based syntax with Kannada keywords, lowering the barrier to entry for native users.

I built the front end part of the website where I needed to connect web code editor to the backend and enable users to code in the terminal and entire website.`,
    tech: ["Node.js", "JavaScript", "Next.js", "AWS", "React", "X-term"],
    github: "https://github.com/Vilas-cp/macha-lang.git",
    live: null,
    year: "2024",
    status: "Active",
    highlights: [
      "Designed custom programming language syntax in Kannada",
      "Code editor in the website",
      "Improved accessibility for regional language users",
    ],
  },
  {
    slug: "habitable-exoplanets",
    title: "Habitable Exoplanets",
    tagline: "NASA Space Apps Finalist Project",
    description:
      "A 3D virtual universe showcasing habitable exoplanets with interactive visualization.",
    longDescription: `This project was built during the NASA Space Apps Hackathon 2024, where our team designed a 3D interactive universe to explore habitable exoplanets.

Using Three.js and React Three Fiber, we created immersive visualizations to help users understand planetary systems. The project strengthened my skills in 3D rendering, performance optimization, and teamwork under hackathon constraints.`,
    tech: ["Next.js", "Three.js", "React Three Fiber", "Python", "Docker"],
    github:
      "https://github.com/ManojaD2004/nasa-space-app-2024-final-submission",
    live: null,
    year: "2024",
    status: "Active",
    highlights: [
      "Finalist in NASA Space Apps Hackathon 2024",
      "Built immersive 3D planetary visualizations",
      "Collaborated in a fast-paced hackathon environment",
    ],
  },
  {
  slug: "dolphin",
  title: "Dolphin",
  tagline: "Cloud Hosting Platform with CI/CD",
  description:
    "A cloud hosting platform with GitHub CI/CD integration, featuring a frontend dashboard and SSH-based web terminal access.",
  longDescription: `Dolphin is a cloud hosting platform developed during the AmBITion 2.0 Hackathon. It enables users to deploy and manage applications with integrated CI/CD pipelines using GitHub.

I worked primarily on the frontend, building the user dashboard using Next.js and TypeScript. I also implemented SSH-based connectivity to the backend, enabling users to interact with a web-based terminal for remote server access.

This project helped me gain hands-on experience with frontend architecture, real-time interactions, and integrating system-level features like SSH into web applications.`,
  tech: ["Next.js", "Docker", "Nginx", "TypeScript", "Zod"],
  github: "https://github.com/ManojaD2004/dolphin",
  live: null,
  year: "2025",
  status: "Active",
  highlights: [
    "Built responsive frontend dashboard using Next.js",
    "Implemented SSH connection for web-based terminal access",
    "Integrated frontend with backend deployment workflows",
  ],
},
  {
    slug: "food-delivery-app",
    title: "React Native Food Delivery App",
    tagline: "Cross-platform food ordering application",
    description:
      "A mobile food delivery app with real-time updates, payments, and CMS integration.",
    longDescription: `This is a cross-platform mobile application built using React Native. It allows users to browse menus, place orders, and make secure payments.

I integrated Sanity CMS for dynamic content management and Stripe API for payments. The project helped me gain experience in mobile development, state management, and real-time data handling.`,
    tech: ["React Native", "Sanity CMS", "Firebase", "Redux", "Stripe API"],
    github: "https://github.com/Vilas-cp/first-app.git",
    live: null,
    year: "2023",
    status: "Active",
    highlights: [
      "Built cross-platform mobile application",
      "Integrated Stripe for payments",
      "Used Firebase for real-time updates",
    ],
  },
  {
    slug: "cctv-productivity",
    title: "CCTV Employee Productivity Detection",
    tagline: "Real-time surveillance and tracking system",
    description:
      "A system that detects and tracks individuals in live CCTV footage and alerts for unauthorized access.",
    longDescription: `This project focuses on real-time monitoring using computer vision. It detects and tracks individuals from CCTV footage and sends alerts when unauthorized persons are detected.

I used OpenCV and TensorFlow for detection and integrated it with a web interface using Next.js. This project strengthened my understanding of computer vision and real-time systems.`,
    tech: ["Python", "OpenCV", "TensorFlow", "Next.js", "WebRTC"],
    github: "",
    live: null,
    year: "2025",
    status: "Active",
    highlights: [
      "Real-time person detection using AI",
      "Integrated alert system for unauthorized access",
      "Used WebRTC for live streaming",
    ],
  },
  {
    slug: "ai-pdf-chat",
    title: "AI-Powered Chat with PDFs",
    tagline: "Smart document assistant with AI",
    description:
      "An AI-powered system to interact with PDFs, generate summaries, and create exam questions.",
    longDescription: `This project is an AI-powered document assistant that allows users to upload PDFs and interact with them using natural language.

It can generate summaries, answer questions, and even create exam-style questions. Built using LangChain and OpenAI, this project helped me explore LLMs, embeddings, and real-world AI applications.`,
    tech: ["Next.js", "LangChain", "Firebase", "OpenAI"],
    github: "",
    live: null,
    year: "2025",
    status: "Active",
    highlights: [
      "Built AI chatbot for document interaction",
      "Generated summaries and exam questions",
      "Integrated LLMs using LangChain",
    ],
  },
];

export const experience = [
  {
    company: "Clover Bay Technologies",
    role: "Software Engineer Intern",
    period: "2026 — Present",
    location: "Bengaluru, India",
    description:
      "Worked on client-based web applications, primarily focusing on frontend development using React and Next.js. Built and optimized user-facing features while improving overall application performance.",
    highlights: [
      "Developed and shipped multiple frontend features for client projects",
      "Optimized React applications to improve performance and reduce load times",
      "Built complex UI components and improved user experience",
      "Collaborated with backend teams to integrate APIs and ensure smooth data flow",
    ],
  },
  {
  company: "Dhansethu",
  role: "Frontend Engineer Intern",
  period: "2025 — 2026",
  location: "Remote",
  description:
    "Worked as a frontend intern building complete user-facing applications including admin dashboards, user portals, and payment-integrated systems.",
  highlights: [
    "Developed admin console, user portal, and main website using React",
    "Implemented role-based authentication and access control",
    "Integrated Razorpay payment gateway for secure transactions",
    "Built dynamic UI components and handled real-time data rendering",
    "Collaborated with backend APIs to ensure smooth end-to-end functionality",
  ],
}
];

export const achievements = [
  {
    title: "TECHgium LTTS 8th edition",
    description:
      "Won Academic Choice Award in this competation and we were one among 10,000 competing in INDIA",
    year: "2025",
  },
  {
    title: "Oracle APEX Xclearate",
    description: "Won 2nd Place in Oracle Hackathon",
    year: "2024",
  },
  {
    title: "NASA Space Apps Challenge",
    description:
      "Were Global Finalists among 18,000 teams competing across the glob and were in top 20 worldwide",
    year: "2024",
  },
];

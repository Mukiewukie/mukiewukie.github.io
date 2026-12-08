export interface Project {
  title: string;
  description: string;
  stack: string[];
  link?: string;
  website?: string;
  chiefDelphi?: string;
  image?: string;
  preview?: boolean;
}

export interface Highlight {
  title: string;
  description: string;
  isParent?: boolean;
  indentLevel?: number;
  image?: string;
}

export interface Award {
  title: string;
  group: string;
  category: string;
  description?: string;
}

export const projects: Project[] = [
  {
    title: "FRCElectrical.org",
    description:
      "I help build FRCElectrical.org with other students and mentors. It’s a free, open-source site for FRC teams, with electrical lessons, wiring guides, tool and parts suggestions, and resources for teachers. I also help update the site and learn from feedback from the teams who use it.",
    stack: ["FRC", "Electrical Design", "Control Systems", "Debugging"],
    link: "https://github.com/FRCElectrical/FRCElectrical.org",
    website: "https://frcelectrical.org",
    chiefDelphi:
      "https://www.chiefdelphi.com/t/introducing-frcelectrical-org-ai-free-high-quality-open-source-electrical-knowledge/522889",
    preview: true,
  },
  {
    title: "Lunaris360",
    description:
      "Lunaris360 is a site for exploring the Moon and learning from scientific data. It brings NASA and other national data into one place. Users can follow guided missions, look at landing sites and related data, or explore the lunar surface on their own. The goal is to help students, educators, researchers, and mission planners understand the Moon and plan future missions.",
    stack: [
      "Lunar Exploration",
      "NASA Data",
      "Interactive Visualization",
      "Mission Planning",
    ],
    website: "https://www.lunaris360.earth/",
    preview: true,
  },
  {
    title: "Science Olympiad Build Captain Work",
    description:
      "I helped my teammates prepare for four Science Olympiad build events: Helicopter, Boomilever, Electric Vehicle, and Robot Tour. We built and tested a model helicopter, a light bridge, a small car, and a robot that followed a course. We had to adjust our designs often, and I learned from the versions that didn’t work.",
    stack: [
      "CAD",
      "Prototyping",
      "Mechanical Design",
      "Engineering Design Process",
    ],
    image: "/images/Helicopter-2025-Image.jpg",
  },
  {
    title: "Software Engineering Internship",
    description:
      "At Qualizeal, I worked with the software team on a web app for EEG, or brainwave, data. We tested whether a convolutional neural network could sort the data into emotional states. I learned how the front end and back end fit together, and why careful data prep and testing matter.",
    stack: ["Python", "EEG Data", "CNN", "Machine Learning"],
    link: "https://github.com/Mukiewukie/EEG-Processing-Site-Internship",
  },
  {
    title: "Discord Bot Development",
    description:
      "I built a Discord bot with custom commands and integrations that handle routine tasks and make the server easier to use.",
    stack: ["Python", "Discord API", "Asyncio"],
    image: "/images/discord-bot-screenshot.png",
  },
  {
    title: "AI Workforce Mobility Navigator",
    description:
      "I helped build a site where people in Charlotte can explore growing job fields, find nearby training, and see how to get there.",
    stack: [
      "Next.js",
      "scikit-learn",
      "OpenRouteService",
      "Firebase",
      "NCWorks data",
    ],
    link: "https://github.com/Mukiewukie/charlotte-pathfinder-ai",
  },
  {
    title: "FileAtlas / GreenCode Hack",
    description:
      "Our team built a tool that lets people search for files in everyday language, see how files connect, organize documents, and find duplicates.",
    stack: [
      "Next.js",
      "Google Drive APIs",
      "OpenAI APIs",
      "Graph visualization",
      "Metadata analysis",
    ],
    link: "https://github.com/tralalero-tech-support/greencode-hack",
  },
  {
    title: "Hyperion Space App",
    description:
      "I helped make an app that looks for unusual patterns in seismic data. It filters background noise and compares data from different time periods.",
    stack: [
      "Signal processing",
      "Bandpass filter",
      "Lowpass filter",
      "Anomaly detection",
      "Space data analysis",
    ],
    link: "https://github.com/qwertycloudhub/hyperion-space-app",
  },
  {
    title: "Aid Compass",
    description:
      "I helped build a chat-based site to help people in North Carolina find disaster aid. It asks questions to narrow down programs and keeps documents, deadlines, and next steps together.",
    stack: [
      "Next.js",
      "Claude API",
      "Firebase",
      "Firestore",
      "Resend",
    ],
    link: "https://github.com/quadruple-t/cac-2026",
  },
  {
    title: "mukiewukie.github.io",
    description:
      "I built this site to share my projects and what I’m learning. Yes, I put my portfolio in my portfolio.",
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
    ],
    link: "https://github.com/Mukiewukie/mukiewukie.github.io",
    website: "https://mukiewukie.github.io/",
    preview: true,
  },
];

export const experienceHighlights: Highlight[] = [
  {
    title: "Programming and Software Development",
    description: "",
    isParent: true,
  },
  {
    title: "Software Engineering Intern at Qualizeal",
    description:
      "At Qualizeal, I worked on a web app for EEG data. I helped test whether a convolutional neural network and SMOTE could sort the data into emotional states. I learned how the front and back ends work together, and why careful data prep and testing matter.",
    indentLevel: 1,
  },
  {
    title: "Hackathon Projects",
    description:
      "I’ve worked with new teammates on AI apps, file tools, and a space-data project. At hackathons, we have a short time to come up with an idea, build a working version, and show it to others.",
    indentLevel: 1,
  },
  {
    title: "Founder and Core Contributor of FRCElectrical.org",
    description:
      "I helped start FRCElectrical.org with students, mentors, and volunteers so FRC teams could find electrical resources in one place. I help update the site and moderate Jimmy’s Electrical Server. We use feedback from teams to keep making the site better.",
    indentLevel: 1,
  },
  {
    title: "Personal Software Projects",
    description:
      "I’ve built websites and smaller tools with Next.js, React, and Python. I’ve also connected projects to services like OpenAI and Firebase. I learn the most when I’m working on a real problem.",
    indentLevel: 1,
  },
  {
    title: "Robotics and Engineering",
    description: "",
    isParent: true,
  },
  {
    title: "Engineering Captain, YETI 3506 Robotics",
    description:
      "I’m an engineering captain and driver with YETI 3506. I drove during the playoffs at the FIRST Robotics World Championship, where our alliance won the Hopper Division. During the season, my teammates and I tested our robot and made improvements. We learned from each other and from the teams we competed against.",
    indentLevel: 1,
    image: "/images/DSC_3879.jpg",
  },
  {
    title: "Founder, Treasurer, and Build Captain, Science Olympiad",
    description:
      "I helped start my school’s Science Olympiad program and served as a build captain. My teammates and I prepared for Helicopter, Boomilever, Electric Vehicle, and Robot Tour. We built and tested each design, adjusting the helicopter’s weight, balance, and rotors between flights. Seeing our designs improve after a rough first try made the work worth it.",
    indentLevel: 1,
  },
  {
    title: "Mentoring and Education",
    description: "",
    isParent: true,
  },
  {
    title: "Calculus School TA",
    description:
      "As a Calculus AB/BC teaching assistant, I helped students work through difficult concepts and answer questions during class. I also graded assignments and exams, and supported students as they practiced new topics.",
    indentLevel: 1,
  },
  {
    title: "FLL/FTC Mentoring",
    description:
      "I help FLL and FTC students learn robotics and programming. We build and test their ideas together.",
    indentLevel: 1,
  },
  {
    title: "Kumon Assistant",
    description:
      "I help students with math and reading and keep their assignments organized in KumonConnect.",
    indentLevel: 1,
  },
  {
    title: "Founder, School Model United Nations",
    description:
      "I helped start my school’s Model UN club and prepare students for conferences. We practice researching topics, making arguments, and speaking in front of others. I’m learning right alongside them.",
    indentLevel: 1,
  },
  {
    title: "Founder, School Envirothon Program",
    description:
      "I helped start my school’s Envirothon team and competed with it at regional and state events.",
    indentLevel: 1,
  },
  {
    title: "Leadership and Advocacy",
    description: "",
    isParent: true,
  },
  {
    title: "SASA Advocate",
    description:
      "I visited the state capitol and spoke with lawmakers about supporting science, technology, engineering, and math programs in schools.",
    indentLevel: 1,
  },
  {
    title: "Healthcare and Social Impact",
    description: "",
    isParent: true,
  },
  {
    title: "Accessible Health Equity Committee Member at Diphda Medical Company",
    description:
      "For four years, I’ve helped share health information with communities in India and Nigeria. I also supported an online store where people could find affordable health products through Medicaid.",
    indentLevel: 1,
  },
];

export const awards: Award[] = [
  {
    title: "Division Winner, FIRST Robotics World Championship",
    group: "Robotics",
    category: "World Championship",
    description:
      "I was our team’s main driver, and we finished in the top 32 out of 600 teams. Our alliance included teams from Australia, Canada, and Maine. Together, we won the Hopper Division.",
  },
  {
    title: "Hopper Division Engineering Inspiration Award, FIRST Robotics World Championship",
    group: "Robotics",
    category: "World Championship · 1 of 74 teams",
    description:
      "The award recognized our team’s work in the community, including mentoring, demonstrations, and supporting STEM. We also won the Hopper Division that year.",
  },
  {
    title: "Team Sustainability Award, FIRST Robotics World Championship",
    group: "Robotics",
    category: "World Championship",
  },
  {
    title: "1st Place, Optics Physics & Lab, Boyceville Invitational Science Olympiad",
    group: "Science Olympiad",
    category: "1 of 215 teams",
    description:
      "The event covered light and vision, including eye diseases and how light bends. In the lab, we traced how light moved through a set of mirrors.",
  },
  {
    title: "1st Place, Chandrayaan Science Fair",
    group: "Science Fair and Programming",
    category: "Science Fair",
    description:
      "I researched the Chandrayaan launch, built a working rover and a smaller rocket model, and presented the project to high school teams from across the state. It won first place.",
  },
  {
    title: "1st Place, GreenCode Hackathon",
    group: "Science Fair and Programming",
    category: "Programming · State level · 1 of 10 teams",
    description:
      "My team built FileAtlas, a Google Drive tool for making project mind maps, finding similar files, and keeping them in sync.",
  },
  {
    title: "Verbal Commendation at MUNCH",
    group: "Club Competitions",
    category: "Model United Nations",
  },
  {
    title: "Delegation Award, Carolinas Conference",
    group: "Club Competitions",
    category: "Model United Nations",
  },
  {
    title: "1st Place, Optics, Boyceville Invitational",
    group: "Science Olympiad",
    category: "National level",
  },
  {
    title: "3rd Place, Geological Mapping, 5th Place, Helicopter",
    group: "Science Olympiad",
    category: "Regionals",
  },
  {
    title: "6th Place, Geological Mapping, 10th Place, Optics and Helicopter",
    group: "Science Olympiad",
    category: "States",
  },
  {
    title: "Impact Award, Asheville Event",
    group: "Robotics",
    category: "Regional",
  },
  {
    title: "Impact Award, DCMP",
    group: "Robotics",
    category: "State",
  },
  {
    title: "6th Place, Envirothon",
    group: "Club Competitions",
    category: "Regionals",
  },
  {
    title: "8th Place, Envirothon",
    group: "Club Competitions",
    category: "States",
  },
  {
    title: "AutoCAD Certification",
    group: "Technical Recognition",
    category: "Technical certification",
  },
  {
    title: "Software Engineering Internship Certification, Qualizeal",
    group: "Technical Recognition",
    category: "Professional certification",
  },
  {
    title: "Cabarrus County Winner",
    group: "Robotics",
    category: "Regional",
  },
  {
    title: "Elon District Winner",
    group: "Robotics",
    category: "Regional",
  },
  {
    title: "Innovation in Controls",
    group: "Robotics",
    category: "Regional",
  },
  {
    title: "6th Ranking",
    group: "Robotics",
    category: "States",
  },
  {
    title: "4th Place, Envirothon",
    group: "Club Competitions",
    category: "Regionals",
  },
];

export const contactLinks = [
  { label: "Email", href: "mailto:16mukeshr@gmail.com" },
  { label: "GitHub", href: "https://github.com/Mukiewukie" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/mukesh-ramanathan-6b0480280/",
  },
];

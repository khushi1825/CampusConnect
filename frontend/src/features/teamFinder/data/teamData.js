
export const currentUser = {
  id: "user1",
  name: "Arya Gupta",
  email: "arya@example.com",
  department: "Computer Science",
  year: "4th Year",
  profileImage: "",
  skills: ["Java", "React", "JavaScript", "MongoDB"],
  interests: ["Web Development", "AI/ML", "Hackathons"],
};

export const categories = [
  "All",
  "Web Development",
  "App Development",
  "AI/ML",
  "Data Science",
  "Cybersecurity",
  "Blockchain",
  "IoT",
];

export const teams = [
  {
    id: "team1",
    name: "CodeCrafters",
    tagline: "Turning innovative ideas into reality",
    description:
      "A team of passionate developers building innovative web applications and exploring modern technologies.",
    category: "Web Development",
    ownerId: "user2",
    ownerName: "Rahul Sharma",
    skills: ["React", "Node.js", "MongoDB", "JavaScript"],
    requiredSkills: ["Express.js", "UI/UX Design"],
    members: [
      {
        id: "user2",
        name: "Rahul Sharma",
        role: "Team Leader",
        skills: ["React", "Node.js"],
      },
      {
        id: "user3",
        name: "Priya Singh",
        role: "Frontend Developer",
        skills: ["HTML", "CSS", "JavaScript"],
      },
    ],
    maxMembers: 5,
    status: "Recruiting",
    projectName: "Campus Marketplace",
    createdAt: "2026-11-10",
  },
  {
    id: "team2",
    name: "AI Innovators",
    tagline: "Building intelligent solutions for tomorrow",
    description:
      "We are exploring artificial intelligence and machine learning through practical projects and research.",
    category: "AI/ML",
    ownerId: "user4",
    ownerName: "Ankit Verma",
    skills: ["Python", "Machine Learning", "TensorFlow"],
    requiredSkills: ["Deep Learning", "Data Analysis"],
    members: [
      {
        id: "user4",
        name: "Ankit Verma",
        role: "Team Leader",
        skills: ["Python", "Machine Learning"],
      },
      {
        id: "user5",
        name: "Sneha Jain",
        role: "ML Developer",
        skills: ["Python", "TensorFlow"],
      },
    ],
    maxMembers: 4,
    status: "Recruiting",
    projectName: "Smart Study Assistant",
    createdAt: "2026-11-12",
  },
  {
    id: "team3",
    name: "AppSphere",
    tagline: "Creating experiences beyond the screen",
    description:
      "A student development team focused on creating useful and user-friendly mobile applications.",
    category: "App Development",
    ownerId: "user6",
    ownerName: "Karan Mehta",
    skills: ["Flutter", "Dart", "Firebase"],
    requiredSkills: ["UI/UX Design", "API Integration"],
    members: [
      {
        id: "user6",
        name: "Karan Mehta",
        role: "Team Leader",
        skills: ["Flutter", "Dart"],
      },
      {
        id: "user7",
        name: "Riya Kapoor",
        role: "Developer",
        skills: ["Firebase", "Dart"],
      },
    ],
    maxMembers: 5,
    status: "Recruiting",
    projectName: "Student Utility App",
    createdAt: "2026-11-15",
  },
  {
    id: "team4",
    name: "Data Explorers",
    tagline: "Discovering insights hidden in data",
    description:
      "We work with datasets, analytics, and visualization to solve real-world problems.",
    category: "Data Science",
    ownerId: "user8",
    ownerName: "Aman Gupta",
    skills: ["Python", "SQL", "Pandas", "Power BI"],
    requiredSkills: ["Statistics", "Machine Learning"],
    members: [
      {
        id: "user8",
        name: "Aman Gupta",
        role: "Team Leader",
        skills: ["Python", "SQL"],
      },
    ],
    maxMembers: 4,
    status: "Recruiting",
    projectName: "Placement Data Analytics",
    createdAt: "2026-11-18",
  },
];

export const joinRequests = [
  {
    id: "request1",
    teamId: "team1",
    teamName: "CodeCrafters",
    userId: "user9",
    userName: "Neha Agarwal",
    department: "Computer Science",
    year: "3rd Year",
    skills: ["Java", "React", "CSS"],
    message:
      "I would love to contribute to your project and improve my development skills.",
    status: "Pending",
    createdAt: "2026-11-25",
  },
  {
    id: "request2",
    teamId: "team2",
    teamName: "AI Innovators",
    userId: "user10",
    userName: "Vikram Singh",
    department: "Computer Science",
    year: "4th Year",
    skills: ["Python", "Data Analysis"],
    message:
      "I have worked on Python projects and would like to explore machine learning.",
    status: "Pending",
    createdAt: "2026-11-26",
  },
];

export const myTeamIds = ["team1"];


export const eventCategories = [
  "All",
  "Technical",
  "Cultural",
  "Workshop",
  "Hackathon",
  "Sports",
  "Seminar",
];

export const eventsData = [
  {
    id: 1,
    title: "Annual Tech Fest 2026",
 date: "2026-12-15",
registrationDeadline: "2026-11-28",
    time: "10:00 AM",
    venue: "GLA University Auditorium",
    mode: "Offline",
    organizer: "Technical Club",
    description:
      "A university-level technical festival featuring coding competitions, technical exhibitions, project showcases and exciting challenges.",
    eligibility: "All Students",
    capacity: 100,
    registeredCount: 10,
    
    status: "Upcoming",
    tags: ["Technology", "Innovation", "Competition"],
  },
  {
    id: 2,
    title: "Web Development Workshop",
    category: "Workshop",
    date: "2026-12-08",
    time: "11:00 AM",
    venue: "Computer Lab 3",
    mode: "Offline",
    organizer: "Coding Club",
    description:
      "An interactive workshop covering HTML, CSS, JavaScript and modern frontend development practices.",
    eligibility: "All Students",
    capacity: 100,
    registeredCount: 72,
    registrationDeadline: "2026-12-06",
    status: "Upcoming",
    tags: ["Web Development", "Learning"],
  },
  {
    id: 3,
    title: "Inter College Hackathon",
    category: "Hackathon",
    date: "2026-12-20",
    time: "09:00 AM",
    venue: "Innovation Centre",
    mode: "Offline",
    organizer: "Innovation Club",
    description:
      "Build innovative solutions to real-world problems, collaborate with talented developers and compete for exciting prizes.",
    eligibility: "Team Participation",
    capacity: 100,
    registeredCount: 100,
    registrationDeadline: "2026-12-16",
    status: "Upcoming",
    tags: ["Coding", "Innovation", "Teamwork"],
  },
  {
    id: 4,
    title: "Cultural Night 2026",
    category: "Cultural",
    date: "2026-12-25",
    time: "05:00 PM",
    venue: "University Ground",
    mode: "Offline",
    organizer: "Cultural Committee",
    description:
      "An evening celebrating music, dance, art and the diverse talents of our campus community.",
    eligibility: "All Students",
    capacity: 500,
    registeredCount: 320,
    registrationDeadline: "2026-12-22",
    status: "Upcoming",
    tags: ["Music", "Dance", "Entertainment"],
  },
  {
    id: 5,
    title: "Career Guidance Seminar",
    category: "Seminar",
    date: "2027-01-05",
    time: "02:00 PM",
    venue: "Seminar Hall",
    mode: "Offline",
    organizer: "Training and Placement Cell",
    description:
      "Industry professionals share career guidance, placement strategies and insights about current job opportunities.",
    eligibility: "Pre-final and Final Year Students",
    capacity: 200,
    registeredCount: 110,
    registrationDeadline: "2027-01-02",
    status: "Upcoming",
    tags: ["Career", "Placement", "Guidance"],
  },
  {
    id: 6,
    title: "Inter Department Sports Meet",
    category: "Sports",
    date: "2027-01-12",
    time: "08:00 AM",
    venue: "University Sports Complex",
    mode: "Offline",
    organizer: "Sports Committee",
    description:
      "A sports competition bringing together students from different departments through cricket, badminton and athletics.",
    eligibility: "All Students",
    capacity: 250,
    registeredCount: 140,
    registrationDeadline: "2027-01-09",
    status: "Upcoming",
    tags: ["Sports", "Competition", "Fitness"],
  },
];

export const announcementsData = [
  {
    id: 1,
    title: "Registration Open for Annual Tech Fest",
    message:
      "Students can now register for Annual Tech Fest 2026. Participate in technical competitions and showcase your skills.",
    date: "2026-11-29",
    category: "Event Update",
    priority: "High",
    postedBy: "Technical Club",
  },
  {
    id: 2,
    title: "Web Development Workshop Registration",
    message:
      "Registration is open for the upcoming Web Development Workshop. Limited seats are available.",
    date: "2026-11-28",
    category: "Workshop",
    priority: "Medium",
    postedBy: "Coding Club",
  },
  {
    id: 3,
    title: "Cultural Night Auditions",
    message:
      "Students interested in dance, singing and other cultural performances can register for auditions.",
    date: "2026-11-27",
    category: "Cultural",
    priority: "Medium",
    postedBy: "Cultural Committee",
  },
  {
    id: 4,
    title: "Career Guidance Seminar Notice",
    message:
      "The Training and Placement Cell is organizing a career guidance seminar for pre-final and final-year students.",
    date: "2026-11-26",
    category: "Placement",
    priority: "High",
    postedBy: "Placement Cell",
  },
];

export const getEventById = (id) => {
  return eventsData.find((event) => event.id === Number(id));
};

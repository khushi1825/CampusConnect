
import {
  BriefcaseBusiness,
  Users,
  BookOpen,
  CalendarDays
} from "lucide-react";

export const studentDashboardData = {
  stats: {
    placements: 12,
    teams: 8,
    circles: 6,
    events: 5
  },

  activities: [
    {
      id: 1,
      title: "New placement opportunity",
      description: "A new company opportunity has been posted.",
      time: "Today",
      status: "New",
      color: "purple",
      Icon: BriefcaseBusiness
    },
    {
      id: 2,
      title: "Team Finder updated",
      description: "New project teams are available to explore.",
      time: "Yesterday",
      status: "Updated",
      color: "blue",
      Icon: Users
    },
    {
      id: 3,
      title: "Learning circle available",
      description: "Explore new peer learning communities.",
      time: "2 days ago",
      status: "Open",
      color: "orange",
      Icon: BookOpen
    },
    {
      id: 4,
      title: "Upcoming campus event",
      description: "A new campus event has been announced.",
      time: "3 days ago",
      status: "New",
      color: "green",
      Icon: CalendarDays
    }
  ],

  announcements: [
    {
      id: 1,
      date: "29 NOV 2026",
      title: "Placement preparation session",
      description: "Check the placement section for upcoming preparation activities."
    },
    {
      id: 2,
      date: "27 NOV 2026",
      title: "Campus project collaboration",
      description: "Explore Team Finder to connect with students working on projects."
    },
    {
      id: 3,
      date: "25 NOV 2026",
      title: "New learning resources",
      description: "Discover learning resources and peer communities."
    }
  ]
};

export const alumniDashboardData = {
  stats: {
    mentorship: 4,
    connections: 28,
    opportunities: 6,
    events: 3
  },

  opportunities: [
    {
      id: 1,
      title: "Software Development Opportunity",
      company: "Example Technologies",
      type: "Full-time",
      date: "Recently shared"
    },
    {
      id: 2,
      title: "Frontend Development Internship",
      company: "Example Digital",
      type: "Internship",
      date: "Recently shared"
    }
  ]
};

export const adminDashboardData = {
  stats: {
    users: 1250,
    placements: 42,
    events: 18,
    announcements: 15
  },

  updates: [
    {
      id: 1,
      title: "New campus event added",
      description: "An event has been added to the campus calendar.",
      date: "Today"
    },
    {
      id: 2,
      title: "Placement information updated",
      description: "Placement information has been updated.",
      date: "Yesterday"
    },
    {
      id: 3,
      title: "New campus announcement",
      description: "A new announcement is available for students.",
      date: "2 days ago"
    }
  ]
};

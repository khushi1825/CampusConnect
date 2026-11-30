
// Pages
export { default as TeamHome } from "./pages/TeamHome";
export { default as TeamDetails } from "./pages/TeamDetails";
export { default as CreateTeam } from "./pages/CreateTeam";
export { default as MyTeams } from "./pages/MyTeams";
export { default as JoinRequests } from "./pages/JoinRequests";

// Components
export { default as TeamCard } from "./components/TeamCard";
export { default as MemberCard } from "./components/MemberCard";
export { default as SkillTag } from "./components/SkillTag";
export { default as TeamFilter } from "./components/TeamFilter";
export { default as JoinRequestCard } from "./components/JoinRequestCard";

// Mock Data
export {
  teams,
  currentUser,
  categories,
  joinRequests,
  myTeamIds,
} from "./data/teamData";

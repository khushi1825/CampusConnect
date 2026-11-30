
import { createContext, useContext, useState } from "react";
import { Outlet } from "react-router-dom";
import {
  teams as initialTeams,
  joinRequests as initialJoinRequests,
} from "./data/teamData";

const TeamFinderContext = createContext();

export function TeamFinderProvider() {
  const [teams, setTeams] = useState(initialTeams);
  const [requests, setRequests] = useState(initialJoinRequests);

  const addTeam = (newTeam) => {
    setTeams((prevTeams) => [newTeam, ...prevTeams]);
  };

  const addJoinRequest = (newRequest) => {
    const alreadyRequested = requests.some(
      (request) =>
        request.teamId === newRequest.teamId &&
        request.userId === newRequest.userId &&
        (request.status === "Pending" ||
          request.status === "Accepted")
    );

    if (alreadyRequested) return false;

    setRequests((prev) => [newRequest, ...prev]);
    return true;
  };


  const acceptRequest = (requestId) => {
    const request = requests.find(
      (item) => item.id === requestId
    );

    if (!request || request.status !== "Pending") return;

    setRequests((prev) =>
      prev.map((item) =>
        item.id === requestId
          ? { ...item, status: "Accepted" }
          : item
      )
    );

    setTeams((prevTeams) =>
      prevTeams.map((team) => {
        if (
          team.id !== request.teamId ||
          team.members.some((member) => member.id === request.userId) ||
          team.members.length >= team.maxMembers
        ) {
          return team;
        }

        return {
          ...team,
          members: [
            ...team.members,
            {
              id: request.userId,
              name: request.userName,
              role: "Member",
              skills: request.skills || [],
            },
          ],
        };
      })
    );
  };

  const rejectRequest = (requestId) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === requestId
          ? { ...item, status: "Rejected" }
          : item
      )
    );
  };

  return (
    <TeamFinderContext.Provider
      value={{
        teams,
        addTeam,
        requests,
        addJoinRequest,
        acceptRequest,
        rejectRequest,
      }}
    >
      <Outlet />
    </TeamFinderContext.Provider>
  );
}

export function useTeamFinder() {
  const context = useContext(TeamFinderContext);

  if (!context) {
    throw new Error(
      "useTeamFinder must be used inside TeamFinderProvider"
    );
  }

  return context;
}

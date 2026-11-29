
import { useState } from "react";
import { joinRequests } from "../data/teamData";
import JoinRequestCard from "../components/JoinRequestCard";
import "../styles/teamFinder.css";

function JoinRequests({ onAcceptRequest, onRejectRequest }) {
  const [requests, setRequests] = useState(joinRequests);
  const [activeFilter, setActiveFilter] = useState("All");

  const handleAccept = (requestId) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, status: "Accepted" }
          : request
      )
    );

    onAcceptRequest?.(requestId);
  };

  const handleReject = (requestId) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === requestId
          ? { ...request, status: "Rejected" }
          : request
      )
    );

    onRejectRequest?.(requestId);
  };

  const pendingCount = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  const acceptedCount = requests.filter(
    (request) => request.status === "Accepted"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "Rejected"
  ).length;

  const filteredRequests =
    activeFilter === "All"
      ? requests
      : requests.filter(
          (request) => request.status === activeFilter
        );

  return (
    <div className="join-requests-page">
      <div className="join-requests-header">
        <div>
          <span className="page-eyebrow">TEAM MANAGEMENT</span>
          <h1>Join Requests</h1>
          <p>
            Review students who want to become part of your team.
          </p>
        </div>

        <div className="join-requests-header-icon">
          <span>✉</span>
        </div>
      </div>

      <div className="join-requests-summary">
        <div className="join-requests-stat">
          <div className="join-stat-icon total-icon">📋</div>
          <div>
            <span>Total Requests</span>
            <strong>{requests.length}</strong>
          </div>
        </div>

        <div className="join-requests-stat">
          <div className="join-stat-icon pending-icon">⏳</div>
          <div>
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>
        </div>

        <div className="join-requests-stat">
          <div className="join-stat-icon accepted-icon">✓</div>
          <div>
            <span>Accepted</span>
            <strong>{acceptedCount}</strong>
          </div>
        </div>

        <div className="join-requests-stat">
          <div className="join-stat-icon rejected-icon">✕</div>
          <div>
            <span>Rejected</span>
            <strong>{rejectedCount}</strong>
          </div>
        </div>
      </div>

      <div className="join-requests-section">
        <div className="join-requests-section-heading">
          <div>
            <h2>Student Applications</h2>
            <p>Manage incoming team membership requests.</p>
          </div>

          <span className="join-requests-count">
            {filteredRequests.length} requests
          </span>
        </div>

        <div className="join-request-filters">
          {["All", "Pending", "Accepted", "Rejected"].map(
            (filter) => (
              <button
                key={filter}
                className={
                  activeFilter === filter ? "active" : ""
                }
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
                {filter === "Pending" && pendingCount > 0 && (
                  <span className="filter-count">
                    {pendingCount}
                  </span>
                )}
              </button>
            )
          )}
        </div>

        {filteredRequests.length > 0 ? (
          <div className="join-requests-grid">
            {filteredRequests.map((request) => (
              <JoinRequestCard
                key={request.id}
                request={request}
                onAccept={handleAccept}
                onReject={handleReject}
              />
            ))}
          </div>
        ) : (
          <div className="join-requests-empty">
            <div className="empty-request-icon">✉</div>
            <h3>No {activeFilter.toLowerCase()} requests</h3>
            <p>
              {activeFilter === "All"
                ? "There are no student applications yet."
                : `You don't have any ${activeFilter.toLowerCase()} requests right now.`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default JoinRequests;

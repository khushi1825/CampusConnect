
import { Navigate, Outlet, Route, Routes } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { PlacementHome, PlacementDetails, SavedPlacements, InterviewExperiences, Mentorship
} from "../features/placement";
import PublicLayout from "../layouts/PublicLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import StudentDashboard from "../pages/StudentDashboard";
import AlumniDashboard from "../pages/AlumniDashboard";
import AdminDashboard from "../pages/AdminDashboard";
import NotFound from "../pages/NotFound";
import { EventsHome } from "../features/events";


function ProtectedRoute() {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

function DashboardRedirect() {
  const { user } = useAuth();

  if (user?.role === "admin") return <AdminDashboard />;
  if (user?.role === "alumni" || user?.role === "senior") {
    return <AlumniDashboard />;
  }

  return <StudentDashboard />;
}

function FeaturePlaceholder({ title }) {
  return (
    <div className="dashboard-page">
      <div className="dashboard-panel feature-placeholder">
        <span className="section-eyebrow">CAMPUS CONNECT MODULE</span>
        <h2>{title}</h2>
        <p>
          This module is being developed by its assigned team member.
          It will be available here after integration.
        </p>
      </div>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<DashboardRedirect />} />
          <Route path="/dashboard/placement" element={<PlacementHome />} />
          <Route path="/dashboard/placement/:id" element={<PlacementDetails />} />
          <Route path="/dashboard/placement/saved" element={<SavedPlacements />} />
          <Route path="/dashboard/placement/interviews" element={<InterviewExperiences />} />
          <Route path="/dashboard/placement/mentorship" element={<Mentorship />} />
          <Route path="/placements" element={<PlacementHome />} />
          <Route path="/teams" element={<FeaturePlaceholder title="Smart Team Finder" />} />
          <Route path="/learning" element={<FeaturePlaceholder title="Peer Learning Circles" />} />
    <Route
    path="/events"
    element={<EventsHome showAdmin={true} />}
  />
</Route>
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;


import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import StudentDashboard from "./pages/student/Dashboard";
import CompanyDashboard from "./pages/company/Dashboard";
import CompanyInternships from "./pages/company/Internships";
import CompanyApplications from "./pages/company/Applications";
import CompanyProfile from "./pages/company/Profile";
import CreateInternship from "./pages/company/CreateInternship";
import EditInternship from "./pages/company/EditInternship";
import Statistics from "./pages/company/Statistics";



import ProtectedRoute from "./components/ProtectedRoute";
import Internships from "./pages/student/Internships";
import StudentProfile from "./pages/student/Profile";
import Applications from "./pages/student/Applications";

import InternshipDetails from "./pages/student/InternshipDetails";
import StudentStatistics from "./pages/student/Statistics";
import Notifications from "./pages/student/Notifications";

import Conversation from "./pages/shared/Conversation";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Pages publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Espace étudiant */}
        <Route
          path="/student/dashboard"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/internships"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Internships />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/internships/:id"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <InternshipDetails />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/profile"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/applications"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Applications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/statistics"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <StudentStatistics />
            </ProtectedRoute>
          }
        />

        <Route
          path="/student/notifications"
          element={
            <ProtectedRoute allowedRoles={["student"]}>
              <Notifications />
            </ProtectedRoute>
          }
        />

        {/* Espace entreprise */}
        <Route
          path="/company/dashboard"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <CompanyDashboard />
            </ProtectedRoute>
          }
        />


        <Route
          path="/company/profile"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <CompanyProfile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/internships"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <CompanyInternships />
            </ProtectedRoute>
          }
        />


        <Route
          path="/company/internships/create"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <CreateInternship />
            </ProtectedRoute>
          }
        />


        <Route
          path="/company/internships/:internshipId/edit"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <EditInternship />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/internships/:internshipId/applications"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <CompanyApplications />
            </ProtectedRoute>
          }
        />

        <Route
          path="/company/statistics"
          element={
            <ProtectedRoute allowedRoles={["company"]}>
              <Statistics />
            </ProtectedRoute>
          }
        />


        {/* Messagerie étudiant / entreprise */}
        <Route
          path="/messages/:applicationId"
          element={
            <ProtectedRoute allowedRoles={["student", "company"]}>
              <Conversation />
            </ProtectedRoute>
          }
        />

        {/* Page introuvable */}
        <Route
          path="*"
          element={
            <div className="flex min-h-screen items-center justify-center">
              <h1 className="text-3xl font-bold text-blue-950">
                404 - Page introuvable
              </h1>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

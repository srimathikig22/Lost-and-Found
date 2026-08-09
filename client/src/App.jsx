import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ReportLost from "./pages/ReportLost";
import ReportFound from "./pages/ReportFound";
import LostItems from "./pages/LostItems";
import FoundItems from "./pages/FoundItems";
import MyReports from "./pages/MyReports";
import MyFoundItems from "./pages/MyFoundItems";
import LostItemDetails from "./pages/LostItemDetails";
import FoundItemDetails from "./pages/FoundItemDetails";
import ClaimForm from "./pages/ClaimForm";
import MyClaims from "./pages/MyClaims";
import ClaimsOnMyItems from "./pages/ClaimsOnMyItems";
import About from "./pages/About";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";

function AppLayout() {
  const location = useLocation();
  const hideNavbar = location.pathname.startsWith("/admin");

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/LostItems" element={<LostItems />} />
        <Route path="/FoundItems" element={<FoundItems />} />
        <Route path="/lost-items/:id" element={<LostItemDetails />} />
        <Route path="/found-items/:id" element={<FoundItemDetails />} />
        <Route path="/about" element={<About />} />

        {/* Protected Routes (must be logged in) */}
        <Route
          path="/ReportLost"
          element={
            <ProtectedRoute>
              <ReportLost />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ReportFound"
          element={
            <ProtectedRoute>
              <ReportFound />
            </ProtectedRoute>
          }
        />
        <Route
          path="/MyReports"
          element={
            <ProtectedRoute>
              <MyReports />
            </ProtectedRoute>
          }
        />
        <Route
          path="/MyFoundItems"
          element={
            <ProtectedRoute>
              <MyFoundItems />
            </ProtectedRoute>
          }
        />
        <Route
          path="/claim/:id"
          element={
            <ProtectedRoute>
              <ClaimForm />
            </ProtectedRoute>
          }
        />
        <Route
          path="/MyClaims"
          element={
            <ProtectedRoute>
              <MyClaims />
            </ProtectedRoute>
          }
        />
        <Route
          path="/ClaimsOnMyItems"
          element={
            <ProtectedRoute>
              <ClaimsOnMyItems />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}

export default App;

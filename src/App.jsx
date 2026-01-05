import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import UserLayout from "./layouts/UserLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SingleBook from "./pages/SingleBook";
import Profile from "./pages/Profile";
import MyRentals from "./pages/MyRentals";
import LikedBooks from "./pages/LikedBooks";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminBooks from "./pages/AdminBooks";
import AddBook from "./pages/AddBook";
import AdminRentals from "./pages/AdminRentals";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* ROOT REDIRECT */}
        <Route
          path="/"
          element={
            token
              ? role === "admin"
                ? <Navigate to="/admin/dashboard" />
                : <Navigate to="/home" />
              : <Navigate to="/login" />
          }
        />

        {/* AUTH */}
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <Register />}
        />

        {/* USER ROUTES */}
        <Route element={<UserLayout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/book/:id" element={<SingleBook />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/liked-books" element={<LikedBooks />} />
          <Route path="/my-rentals" element={<MyRentals />} />
        </Route>

        {/* ADMIN ROUTES */}
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminLayout />
            </AdminProtectedRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="books" element={<AdminBooks />} />
          <Route path="add-book" element={<AddBook />} />
          <Route path="rentals" element={<AdminRentals />} />
        </Route>

        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

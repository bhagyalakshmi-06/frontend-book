import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import AdminProtectedRoute from "./components/AdminProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import SingleBook from "./pages/SingleBook";
import Profile from "./pages/Profile";

import AdminDashboard from "./pages/AdminDashboard";
import AdminUsers from "./pages/AdminUsers";
import AdminBooks from "./pages/AdminBooks";
import AddBook from "./pages/AddBook";
import AdminRentals from"./pages/AdminRentals";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import MyRentals from "./pages/MyRentals";


function App() {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role"); // "admin" | "user"

  return (
    <BrowserRouter>
      <Navbar />
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* ROOT */}
        <Route
          path="/"
          element={
            token ? (
              role === "admin" ? (
                <Navigate to="/admin/dashboard" />
              ) : (
                <Navigate to="/home" />
              )
            ) : (
              <Navigate to="/login" />
            )
          }
        />

        {/* AUTH ROUTES */}
        <Route
          path="/login"
          element={token ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/register"
          element={token ? <Navigate to="/" /> : <Register />}
        />

        {/* USER ROUTES */}
        <Route
          path="/home"
          element={token && role === "user" ? <Home /> : <Navigate to="/login" />}
        />
        <Route
          path="/book/:id"
          element={token && role === "user" ? <SingleBook /> : <Navigate to="/login" />}
        />
        <Route
          path="/profile"
          element={token && role === "user" ? <Profile /> : <Navigate to="/login" />}
        />
        <Route path="/my-rentals" element={<MyRentals />} />


        {/* ADMIN ROUTES */}
        <Route
          path="/admin/dashboard"
          element={
            <AdminProtectedRoute>
              <AdminDashboard />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <AdminProtectedRoute>
              <AdminUsers />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/books"
          element={
            <AdminProtectedRoute>
              <AdminBooks />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/admin/add-book"
          element={
            <AdminProtectedRoute>
              <AddBook />
            </AdminProtectedRoute>
          }
        />
        <Route
  path="/admin/rentals"
  element={
    <AdminProtectedRoute>
      <AdminRentals />
    </AdminProtectedRoute>
  }
/>


        {/* FALLBACK */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Vendors from "./pages/Vendors";
import Services from "./pages/Services";
import Licenses from "./pages/Licenses";
import Users from "./pages/Users";

import PrivateLayout from "./components/PrivateLayout";

/* ======================
   AUTH GUARD
====================== */
const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
};

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC ROUTE */}
        <Route path="/" element={<Login />} />

        {/* PROTECTED ROUTES */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Dashboard />
              </PrivateLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/vendors"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Vendors />
              </PrivateLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/services"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Services />
              </PrivateLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/licenses"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Licenses />
              </PrivateLayout>
            </PrivateRoute>
          }
        />

        <Route
          path="/users"
          element={
            <PrivateRoute>
              <PrivateLayout>
                <Users />
              </PrivateLayout>
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

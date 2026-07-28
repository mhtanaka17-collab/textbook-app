import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import { ProtectedRoute } from "./components/ProtectedRoute";
import { Login } from "./pages/Login";
import { SchoolLedger } from "./pages/SchoolLedger";
import { SchoolList } from "./pages/SchoolList";
import { SignUp } from "./pages/SignUp";

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<SignUp />} />
      <Route
        path="/schools"
        element={
          <ProtectedRoute>
            <SchoolList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/schools/:schoolName"
        element={
          <ProtectedRoute>
            <SchoolLedger />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/schools" replace />} />
    </Routes>
  );
}

export default App

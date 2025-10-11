import { Routes, Route, Navigate } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage";
import UsersPage from "./pages/UsersPage";
import Navbar from "./components/Navbar/Navbar";
export default function App() {
  return (
    <>
    <Navbar></Navbar>
    <Routes>
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/users" element={<UsersPage />} />
      <Route path="*" element={<Navigate to="/register" />} />
    </Routes>
    </>
  );
}

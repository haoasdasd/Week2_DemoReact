import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="p-3 bg-blue-600 text-white flex gap-4">
      <Link to="/register" className="hover:underline">Đăng ký</Link>
      <Link to="/users" className="hover:underline">Người dùng</Link>
    </nav>
  );
}

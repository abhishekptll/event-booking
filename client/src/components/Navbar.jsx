import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaTicketAlt } from "react-icons/fa";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    return (
        <nav className="bg-[#241b3a] text-white">
            <div className="row mx-auto max-w-5xl px-4 py-4">
                <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold"><FaTicketAlt className="text-amber-400" />Eventbooking</Link>
                <div className="flex items-center gap-4">
                    <Link to="/">Events</Link>
                    {user ? <>
                        <Link to={user.role === "admin" ? "/admin" : "/dashboard"}>Dashboard</Link>
                        <button className="btn" onClick={() => { logout(); navigate("/login"); }}>Logout</button>
                    </> : <>
                        <Link to="/login">Login</Link>
                        <Link to="/register" className="btn">Sign up</Link>
                    </>}
                </div>
            </div>
        </nav>
    );
}

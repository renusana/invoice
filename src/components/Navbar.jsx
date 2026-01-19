// Navbar page

import { NavLink, useNavigate } from "react-router-dom";
import vtslogo from "../assets/images/vtslogo.png";
import "./Navbar.css";

function Navbar() {
    const navigate = useNavigate();

    const handleLogout = () => {
        navigate("/home");
    };

    return (
        <nav
            className="navbar navbar-expand-lg navbar-dark px-4"
            style={{ backgroundColor: "#11176F" }}
        >
            <div className="container-fluid align-items-center">

                {/* Left: Logo & Title */}
                <NavLink
                    className="navbar-brand d-flex align-items-center gap-2"
                    to="/home"
                >
                    <img
                        src={vtslogo}
                        alt="Vetri IT Systems"
                        width="50"
                    />
                    <div className="lh-sm">
                        <div className="fw-bold">VETRI IT SYSTEMS</div>
                        <small className="text-light">- Invoice Generator -</small>
                    </div>
                </NavLink>

                {/* Center Menu */}
                <div className="collapse navbar-collapse justify-content-center">
                    <ul className="navbar-nav align-items-center gap-4 fs-5">
                        <li className="nav-item">
                            <NavLink className="nav-link fw-semibold text-white py-0" to="/home">
                                Home
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link fw-semibold text-white py-0" to="/client">
                                Client
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link fw-semibold text-white py-0" to="/invoices">
                                Invoices
                            </NavLink>
                        </li>
                    </ul>
                </div>

                {/* Right: Logout */}
                <div className="d-flex align-items-center">
                    <button
                        className="btn btn-outline-light"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>
                </div>

            </div>
        </nav>

    );
}

export default Navbar;

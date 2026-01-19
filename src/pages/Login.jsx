import { useNavigate } from "react-router-dom";
import { useState } from "react";
import vtslogo from "../assets/images/vtslogo.png";
import loginimg from "../assets/images/loginimg.png";

function Login() {
    const navigate = useNavigate();

    // state for inputs
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {
        e.preventDefault();

        // correct credentials
        const correctEmail = "renusana525@gmail.com";
        const correctPassword = "12345";

        if (email === correctEmail && password === correctPassword) {
            navigate("/signup");
        } else {
            alert("Incorrect password, please verify your email");
        }
    };

    return (
        <div className="container-fluid vh-100 bg-success-subtle">
            {/* HEADER */}
            <div className="text-center p-2">
                <img src={vtslogo} alt="Vetri IT Systems" className="mt-3" width="90" />
                <h2 className="mt-2 fw-bold" style={{ color: "#11176F" }}>
                    VETRI IT SYSTEMS
                </h2>
                <p className="fs-5" style={{ color: "#11176F" }}>
                    - Invoice Generator -
                </p>
            </div>

            {/* MAIN */}
            <div className="container d-flex align-items-center">
                <div className="row w-100 justify-content-between align-items-center">

                    {/* LOGIN FORM */}
                    <div className="col-md-5">
                        <div className="card shadow-lg p-5 border-0 rounded-4">

                            <h3 className="text-center mb-2 fw-semibold" style={{ color: "#11176F" }}>
                                Hello, Welcome Back!
                            </h3>
                            <p className="text-center fw-semibold" style={{ color: "#11176F" }}>
                                Login to continue
                            </p>

                            <form onSubmit={handleLogin}>
                                {/* Email */}
                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-person-fill"></i>
                                    </span>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="renusana525@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-lock-fill"></i>
                                    </span>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="12345"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        required
                                    />
                                </div>

                                {/* Remember & Forgot */}
                                <div className="d-flex justify-content-between mb-3">
                                    <div className="form-check">
                                        <input className="form-check-input" type="checkbox" />
                                        <label className="form-check-label">
                                            Remember me
                                        </label>
                                    </div>
                                    <a href="#" className="text-decoration-none">
                                        Forgot Password?
                                    </a>
                                </div>

                                <button
                                    type="submit"
                                    className="btn w-100 py-2 fs-5 mb-3"
                                    style={{ backgroundColor: "#11176F", color: "white" }}
                                >
                                    Login
                                </button>
                            </form>

                            <p className="text-center mt-3">
                                Don't have an account?
                                <span
                                    className="fw-bold ms-1 p-2"
                                    style={{
                                        backgroundColor: "#11176F",
                                        color: "white",
                                        cursor: "pointer"
                                    }}
                                    onClick={() => navigate("/signup")}
                                >
                                    Sign up
                                </span>
                            </p>

                        </div>
                    </div>

                    {/* IMAGE */}
                    <div className="col-md-6 d-none d-md-flex justify-content-end">
                        <img
                            src={loginimg}
                            alt="Login Illustration"
                            className="img-fluid"
                            style={{ maxHeight: "460px", maxWidth: "500px" }}
                        />
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Login;

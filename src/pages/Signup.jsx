// Sign Up Page

import { useNavigate } from "react-router-dom";
import vtslogo from "../assets/images/vtslogo.png";
import signupimg from "../assets/images/signupimg.avif";

function Signup() {
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        navigate("/home");
    };

    return (
        <div className="container-fluid vh-200 bg-success-subtle">

            {/* ===== HEADER : TOP CENTER ===== */}
            <div className="text-center p-2">
                <img src={vtslogo} alt="Vetri IT Systems" className="mt-3" width="90" />
                <h2 className="mt-2 fw-bold" style={{ color: "#11176F" }}>
                    VETRI IT SYSTEMS
                </h2>
                <p className="fs-5" style={{ color: "#11176F" }}>
                    - Invoice Generator -
                </p>
            </div>

            {/* ===== MAIN CONTENT ===== */}
            <div className="container d-flex align-items-center">
                <div className="row w-100 justify-content-between align-items-center">

                    {/* ===== RIGHT SIDE : IMAGE ===== */}
                    <div className="col-md-6 d-none d-md-flex justify-content-end">
                        <img
                            src={signupimg}
                            alt="Signup Illustration"
                            className="img-fluid rounded-4"
                            style={{ maxHeight: "460px", maxWidth: "550px" }}
                        />
                    </div>

                    {/* ===== LEFT SIDE : SIGNUP FORM ===== */}
                    <div className="col-md-5">
                        <div className="card shadow-lg p-5 border-0 rounded-4">

                            <h2 className="text-center mb-2 fw-semibold" style={{ color: "#11176F" }}>
                                Sign Up!
                            </h2>
                            <p className="text-center fw-semibold" style={{ color: "#11176F" }}>
                                Invoicing is about to get easier.
                            </p>

                            <form onSubmit={handleSignup}>

                                {/* Company Name */}
                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-building"></i>
                                    </span>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Star Tech Solutions"
                                        required
                                    />
                                </div>

                                {/* Username / Email */}
                                <div className="mb-3 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-person-fill"></i>
                                    </span>
                                    <input
                                        type="email"
                                        className="form-control"
                                        placeholder="startech@gmail.com"
                                        required
                                    />
                                </div>

                                {/* Password */}
                                <div className="mb-4 input-group">
                                    <span className="input-group-text">
                                        <i className="bi bi-lock-fill"></i>
                                    </span>
                                    <input
                                        type="password"
                                        className="form-control"
                                        placeholder="01234"
                                        required
                                    />
                                </div>

                                <button
                                    className="btn w-100 py-2 fs-5 mb-3"
                                    style={{ backgroundColor: "#11176F", color: "white" }}
                                >
                                    Create free account
                                </button>

                                <button
                                    type="button"
                                    className="btn w-100 py-2 fs-5"
                                    style={{ border: "2px solid #11176F", color: "#11176F" }}
                                    onClick={() => navigate("/")}
                                >
                                    Cancel
                                </button>

                            </form>

                            <p className="text-center mt-4">
                                Already have an account?
                                <span
                                    className="fw-bold ms-2 p-2"
                                    style={{ backgroundColor: "#11176F", color: "white", cursor: "pointer" }}
                                    onClick={() => navigate("/")}
                                >
                                    Login
                                </span>
                            </p>

                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

export default Signup;

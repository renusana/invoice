// New Client Page

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewClient() {
     const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        secondaryEmail: "",
        address: "",
        city: "",
        country: "",
        contact: "",
        totalBilled: "",
        status: "Unpaid"
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Exclude status from validation
        const { status, ...requiredFields } = formData;

        const isEmpty = Object.values(requiredFields).some(
            value => value.trim() === ""
        );

        if (isEmpty) {
            alert("Please fill all the fields");
            return;
        }

        // ✅ USE SAME KEY NAME AS CLIENT PAGE
        const existingClients =
            JSON.parse(localStorage.getItem("clients")) || [];

        localStorage.setItem(
            "clients",
            JSON.stringify([...existingClients, formData])
        );

        navigate("/client");
    };

    return (
        <div className="container my-5">

            {/* Heading */}
            <h2 className="text-center mb-4 fw-bold" style={{ color: "#0a1172" }}>
                New Client
            </h2>

            {/* Form */}
            <form
                className="bg-success-subtle p-3 p-md-5 rounded-4"
                onSubmit={handleSubmit}
            >

                {/* Name */}
                <div className="row mb-3 align-items-center">
                    <label className="col-md-3 fw-semibold">Name</label>
                    <div className="col-md-9">
                        <input
                            type="text"
                            name="name"
                            className="form-control p-2"
                            placeholder="Alex Johnson"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Email */}
                <div className="row mb-3 align-items-center">
                    <label className="col-md-3 fw-semibold">Email</label>
                    <div className="col-md-9">
                        <input
                            type="email"
                            name="email"
                            className="form-control p-2"
                            placeholder="alex@novatech.com"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Secondary Email */}
                <div className="row mb-3 align-items-center">
                    <label className="col-md-3 fw-semibold">Secondary Email</label>
                    <div className="col-md-9">
                        <input
                            type="email"
                            name="secondaryEmail"
                            className="form-control p-2"
                            placeholder="billing@novatech.com"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Address */}
                <div className="row mb-3">
                    <label className="col-md-3 fw-semibold">Address</label>
                    <div className="col-md-9 mb-2">
                        <input
                            type="text"
                            name="address"
                            className="form-control p-2"
                            placeholder="45, MG Road"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="offset-md-3 col-md-9 mb-2">
                        <input
                            type="text"
                            name="city"
                            className="form-control p-2"
                            placeholder="Hyderabad"
                            onChange={handleChange}
                        />
                    </div>
                    <div className="offset-md-3 col-md-9">
                        <input
                            type="text"
                            name="country"
                            className="form-control p-2"
                            placeholder="India"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Contact No */}
                <div className="row mb-3 align-items-center">
                    <label className="col-md-3 fw-semibold">Contact No</label>
                    <div className="col-md-9">
                        <input
                            type="text"
                            name="contact"
                            className="form-control p-2"
                            placeholder="+91 9876543210"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Total Billed */}
                <div className="row mb-4 align-items-center">
                    <label className="col-md-3 fw-semibold">Total Billed</label>
                    <div className="col-md-9">
                        <input
                            type="text"
                            name="totalBilled"
                            className="form-control p-2"
                            placeholder="₹ 1,25,000"
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Save Button */}
                <div className="text-center">
                    <button
                        type="submit"
                        className="btn px-5 py-2 fs-5 fw-semibold w-100 w-md-auto"
                        style={{ backgroundColor: "#0a1172", color: "#fff" }}
                    >
                        Save
                    </button>
                </div>

            </form>
        </div>
    );
}

export default NewClient;

// Client page

import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Client() {

    // FIX 1: Correct state name
    const [clients, setClients] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    {/* Search functionality */ }
    const filteredClients = clients.filter(client =>
        client.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // FIX 2: Use SAME localStorage key
    useEffect(() => {
        const storedClients =
            JSON.parse(localStorage.getItem("clients")) || [];
        setClients(storedClients);
    }, []);

    // FIX 3: Correct variable names
    const updateStatus = (index, newStatus) => {
        const updatedClients = [...clients];
        updatedClients[index].status = newStatus;
        setClients(updatedClients);
        localStorage.setItem("clients", JSON.stringify(updatedClients));
    };

    const deleteClient = (index) => {
        const updatedClients = clients.filter((_, i) => i !== index);
        setClients(updatedClients);
        localStorage.setItem("clients", JSON.stringify(updatedClients));
    };

    return (
        <div className="container py-4">
            <div className="row align-items-center mb-4 g-3">
                <div className="col-md-4">
                    <h2 className="fw-bold" style={{ color: "#0a1172" }}>
                        Clients
                    </h2>
                </div>

                <div className="col-md-8">
                    <div className="d-flex justify-content-end gap-3">

                        {/* Search */}
                        <div className="input-group w-50">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by Client Name"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <span className="input-group-text bg-white">
                                <i className="bi bi-search"></i>
                            </span>
                        </div>

                        {/* Add Client */}
                        <Link
                            to="/newclient"
                            className="btn"
                            style={{ backgroundColor: "#0a1172", color: "#fff" }}
                        >
                            + New Client
                        </Link>

                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="card shadow-sm">
                <div className="card-body p-0">

                    <div className="row fw-bold border-bottom px-3 py-2 d-none d-md-flex">
                        <div className="col-md-3">Name</div>
                        <div className="col-md-4">Email</div>
                        <div className="col-md-2">Total Billed</div>
                        <div className="col-md-3 text-end">Status</div>
                    </div>

                    {filteredClients.map((client, index) => (
                        <div
                            key={index}
                            className="row align-items-center px-3 py-3 border-bottom g-3"
                        >
                            {/* Name */}
                            <div className="col-md-3">
                                <div className="fw-semibold">
                                    {client.name}
                                </div>
                                <small className="text-muted">
                                    {client.contact}
                                </small>
                            </div>

                            {/* Email */}
                            <div className="col-md-4">
                                {client.email}
                            </div>

                            {/* Amount */}
                            <div className="col-md-2">
                                {client.totalBilled}
                            </div>

                            {/* Status + Actions */}
                            <div className="col-md-3 d-flex justify-content-end gap-2">

                                {/* Status Dropdown */}
                                <div className="dropdown">
                                    <button
                                        className={`btn btn-sm ${client.status === "Paid"
                                            ? "btn-success"
                                            : "btn-warning"
                                            } dropdown-toggle`}
                                        data-bs-toggle="dropdown"
                                    >
                                        {client.status}
                                    </button>

                                    <ul className="dropdown-menu">
                                        <li>
                                            <button
                                                className="dropdown-item"
                                                onClick={() =>
                                                    updateStatus(index, "Paid")
                                                }
                                            >
                                                Paid
                                            </button>
                                        </li>
                                        <li>
                                            <button
                                                className="dropdown-item"
                                                onClick={() =>
                                                    updateStatus(index, "Partially Paid")
                                                }
                                            >
                                                Partially Paid
                                            </button>
                                        </li>
                                    </ul>
                                </div>

                                {/* Delete */}
                                <button
                                    className="btn btn-light btn-sm text-danger"
                                    onClick={() => deleteClient(index)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}

                    {filteredClients.length === 0 && (
                        <p className="text-center py-4 text-muted">
                            No matching clients found
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default Client;

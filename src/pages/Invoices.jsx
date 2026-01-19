// Invoices page
import { Link } from "react-router-dom";
import { useState } from "react";

function Invoices() {
    const [searchTerm, setSearchTerm] = useState("");

    const invoices = [
        {
            invoiceNo: "INV001",
            client: "Star Tech Solutions",
            date: "30-10-2025",
            balance: "₹ 1,000"
        },
        {
            invoiceNo: "INV002",
            client: "Nova Tech",
            date: "01-11-2025",
            balance: "₹ 2,500"
        }
    ];

    const filteredInvoices = invoices.filter(invoice =>
        invoice.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
        invoice.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="container py-4 px-3 px-md-5 bg-success-subtle mt-5 rounded-4">

            {/* Header */}
            <div className="row align-items-center mb-4 g-3">
                <div className="col-12 col-md-4">
                    <h2 className="fw-bold text-center text-md-start" style={{ color: "#0a1172" }}>
                        Invoices
                    </h2>
                </div>

                <div className="col-12 col-md-8">
                    <div className="d-flex flex-column flex-md-row gap-3 justify-content-md-end">
                        <div className="input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search by Client or Invoice"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                            <span className="input-group-text bg-white">
                                <i className="bi bi-search"></i>
                            </span>
                        </div>

                        <Link
                            to="/newclient"
                            className="btn w-100 w-md-auto"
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

                    {/* Table Header (hidden on mobile) */}
                    <div className="row fw-bold border-bottom px-3 py-2 d-none d-md-flex">
                        <div className="col-md-3 fs-6">Invoice</div>
                        <div className="col-md-4 fs-6">Client</div>
                        <div className="col-md-2 fs-6">Date</div>
                        <div className="col-md-3 text-end fs-6">Balance Due</div>
                    </div>

                    {/* Rows */}
                    {filteredInvoices.map((invoice, index) => (
                        <div
                            key={index}
                            className="row align-items-center px-3 py-3 border-bottom g-2"
                        >
                            {/* Invoice No */}
                            <div className="col-12 col-md-3">
                                <small className="text-muted d-md-none">Invoice</small>
                                <div className="fw-semibold">{invoice.invoiceNo}</div>
                            </div>

                            {/* Client */}
                            <div className="col-12 col-md-4">
                                <small className="text-muted d-md-none">Client</small>
                                {invoice.client}
                            </div>

                            {/* Date */}
                            <div className="col-6 col-md-2">
                                <small className="text-muted d-md-none">Date</small>
                                {invoice.date}
                            </div>

                            {/* Balance */}
                            <div className="col-6 col-md-3 text-end">
                                <small className="text-muted d-md-none">Balance</small>
                                <div className="fw-semibold">{invoice.balance}</div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* Footer */}
            <p className="mt-3 fw-semibold fs-6 fs-md-5 text-center text-md-start" style={{ color: "#0a1172" }}>
                All your Clients are auto saved here
            </p>
        </div>
    );
}

export default Invoices;

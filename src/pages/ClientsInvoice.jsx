// Clients Invoice Page

import "./ClientsInvoice.css";
import printimg from "../assets/images/printimg.png";
import downloadimg from "../assets/images/downloadimg.png";
import mailimg from "../assets/images/mailimg.png";
import qrcode from "../assets/images/qrcode.png";
import { useLocation, useNavigate } from "react-router-dom";
import { useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";


function ClientsInvoice() {
    const invoiceRef = useRef();
    const location = useLocation();
    const navigate = useNavigate();

    const {
        invoiceData,
        items,
        subtotal,
        tax,
        total,
        logoPreview,
        qrImage
    } = location.state || {};

    // Safety check (direct URL access)
    if (!invoiceData) {
        navigate("/");
        return null;
    }
    {/* Print Logic */ }
    const handlePrint = async () => {
        const element = invoiceRef.current;

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.autoPrint();
        window.open(pdf.output("bloburl"), "_blank");
    };
    {/* Download Logic */ }
    const handleDownload = async () => {
        const element = invoiceRef.current;

        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF("p", "mm", "a4");
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

        pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
        pdf.save(`Invoice-${invoiceData.invoiceInfo.invoiceNo}.pdf`);
    };
    {/* Sending Mail */ }
    const handleMail = () => {
        const subject = `Invoice ${invoiceData.invoiceInfo.invoiceNo}`;
        const body = `
           Hello ${invoiceData.billTo.name},

           Please find your invoice details below:

            Invoice No: ${invoiceData.invoiceInfo.invoiceNo}
            Total Amount: ₹ ${total}

        Thank you,
            ${invoiceData.company.name}
    `;

        window.location.href = `mailto:${invoiceData.billTo.email}?subject=${encodeURIComponent(
            subject
        )}&body=${encodeURIComponent(body)}`;
    };

    return (
        <>
            {/* ===== HEADER ACTIONS ===== */}
            <div className="container-fluid py-5 bg-success-subtle">
                <div className="text-center mb-5">
                    <h2
                        className="fw-bold text-white d-inline-block px-5 py-3 rounded"
                        style={{ backgroundColor: "#0a1172" }}
                    >
                        CLIENT'S INVOICE
                    </h2>
                </div>

                <div className="container">
                    <div className="row text-center g-4 justify-content-center">
                        <div className="col-md-4">
                            <div
                                className="rounded p-4 bg-light d-flex gap-3 justify-content-center align-items-center"
                                style={{ cursor: "pointer" }}
                                onClick={handlePrint}
                            >
                                <img src={printimg} alt="Print" width="30" />
                                <h5 className="mb-0 fw-semibold">Print</h5>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div
                                className="rounded p-4 bg-light d-flex gap-3 justify-content-center align-items-center"
                                style={{ cursor: "pointer" }}
                                onClick={handleDownload}
                            >
                                <img src={downloadimg} alt="Download" width="30" />
                                <h5 className="mb-0 fw-semibold">Download</h5>
                            </div>
                        </div>

                        <div className="col-md-4">
                            <div
                                className="rounded p-4 bg-light d-flex gap-3 justify-content-center align-items-center"
                                style={{ cursor: "pointer" }}
                                onClick={handleMail}
                            >
                                <img src={mailimg} alt="Mail" width="30" />
                                <h5 className="mb-0 fw-semibold">Send via mail</h5>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* ===== INVOICE DETAILS ===== */}
            <div className="container-fluid my-5" ref={invoiceRef}>
                <div className="container rounded border">

                    {/* TOP HEADER */}
                    <div className="row text-white p-3" style={{ backgroundColor: "#0a1172" }}>
                        <div className="col-md-8 d-flex gap-3 align-items-center">
                            <img
                                src={logoPreview}
                                alt="Company Logo"
                                width="70"
                                className="bg-white rounded p-2"
                            />
                            <div>
                                <h5 className="fw-bold mb-1">
                                    {invoiceData.company.name}
                                </h5>
                                <p className="mb-0">
                                    {invoiceData.company.address1}<br />
                                    {invoiceData.company.city}<br />
                                    {invoiceData.company.country}
                                </p>
                            </div>
                        </div>

                        <div className="col-md-4 text-end">
                            <h1 className="fw-bold">INVOICE</h1>
                        </div>
                    </div>

                    {/* CLIENT & INVOICE INFO */}
                    <div className="row p-4 fs-5">
                        <div className="col-md-6">
                            <h5 className="fw-bold mb-3">Invoice To</h5>
                            <p className="mb-1">{invoiceData.billTo.name}</p>
                            <p className="mb-1">{invoiceData.billTo.company}</p>
                            <p className="mb-1">{invoiceData.billTo.address}</p>
                            <p className="mb-1">{invoiceData.billTo.city}</p>
                            <p className="mb-0">{invoiceData.billTo.country}</p>
                        </div>

                        <div className="col-md-6">
                            <div className="row mb-2">
                                <div className="col-6 fw-semibold">Invoice #</div>
                                <div className="col-6">: {invoiceData.invoiceInfo.invoiceNo}</div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-6 fw-semibold">Invoice Date</div>
                                <div className="col-6">: {invoiceData.invoiceInfo.invoiceDate}</div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-6 fw-semibold">Due Date</div>
                                <div className="col-6">: {invoiceData.invoiceInfo.dueDate}</div>
                            </div>
                        </div>
                    </div>

                    {/* ITEMS TABLE */}
                    <div className="container my-3">
                        <table className="table table-bordered text-center">
                            <thead className="table-primary">
                                <tr>
                                    <th className="text-start">Item Name</th>
                                    <th>Qty</th>
                                    <th>Rate</th>
                                    <th>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {items.map((item, index) => (
                                    <tr key={index}>
                                        <td className="text-start fw-semibold">
                                            {item.name}
                                        </td>
                                        <td>{item.qty}</td>
                                        <td>₹ {item.rate}</td>
                                        <td>₹ {item.qty * item.rate}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>

                        {/* TOTAL */}
                        <div className="d-flex justify-content-end align-items-center gap-3">
                            <h5 className="fw-bold">TOTAL</h5>
                            <div
                                className="px-4 py-2 text-white fw-bold rounded"
                                style={{ backgroundColor: "#0a1172" }}
                            >
                                ₹ {total.toFixed(2)}
                            </div>
                        </div>

                        <p className="text-end text-danger small fw-semibold mt-1">
                            INCLUSIVE OF ALL TAXES*
                        </p>
                    </div>

                    <hr />

                    {/* PAYMENT INFO */}
                    <div className="container my-4">
                        <div className="row">
                            <div className="col-md-6 fs-5">
                                <p className="fw-semibold">
                                    {invoiceData.notes}
                                </p>

                                <h5 className="fw-bold mb-3">Payment Info</h5>
                                <p><strong>Account No</strong> : {invoiceData.payment.accountNo}</p>
                                <p><strong>Account Name</strong> : {invoiceData.payment.accountName}</p>
                                <p><strong>IFSC</strong> : {invoiceData.payment.ifsc}</p>

                                {qrImage && (
                                    <img src={qrImage} alt="QR Code" width="140" />
                                )}

                                <p className="fw-semibold mt-3">
                                    {invoiceData.terms}
                                </p>
                            </div>

                            <div className="col-md-6 text-end d-flex flex-column justify-content-center">
                                <h5 className="fw-bold mb-5">ACKNOWLEDGED BY</h5>
                                <hr className="w-75 ms-auto border-dark border-3" />
                                <h6 className="fw-bold mt-3">AUTHORISED SIGN</h6>
                                <p className="mb-0 fw-semibold">
                                    Managing Director, {invoiceData.company.name}
                                </p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
}

export default ClientsInvoice;
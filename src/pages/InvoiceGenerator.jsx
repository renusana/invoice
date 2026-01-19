// Invoice Generator Page 

import uploadimg from "../assets/images/uploadimg.png";
import { useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";

function InvoiceGenerator() {
    const [showPayment, setShowPayment] = useState(false);
    const [showCustomize, setShowCustomize] = useState(false);
    const [qrImage, setQrImage] = useState(null);
    const colorWheelStyle = {
        width: "22px",
        height: "22px",
        borderRadius: "50%",
        background:
            "conic-gradient(red, yellow, lime, cyan, blue, magenta, red)",
        cursor: "pointer"
    };
    {/* Upload Image */ }
    const [logoPreview, setLogoPreview] = useState(uploadimg);
    const fileInputRef = useRef(null);

    const handleLogoClick = () => {
        fileInputRef.current.click();
    };

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setLogoPreview(URL.createObjectURL(file));
        }
    };
    {/* Item's table logic */ }
    const [items, setItems] = useState([
        {
            name: "Website Development Service",
            qty: 1,
            rate: 35000
        },
        {
            name: "Mobile App UI Design",
            qty: 1,
            rate: 18000
        },
        {
            name: "Domain & Hosting (1 Year)",
            qty: 1,
            rate: 6000
        },
        {
            name: "SEO Optimization Package",
            qty: 1,
            rate: 12000
        },
        {
            name: "Annual Maintenance Support",
            qty: 1,
            rate: 9000
        }
    ]);

    const TAX_RATE = 0.18; // 18% tax

    const handleItemChange = (index, field, value) => {
        const updatedItems = [...items];
        updatedItems[index][field] = value;
        setItems(updatedItems);
    };

    const addItem = () => {
        setItems([...items, { name: "", qty: 1, rate: 0 }]);
    };

    const removeItem = (index) => {
        const updatedItems = items.filter((_, i) => i !== index);
        setItems(updatedItems);
    };

    const subtotal = items.reduce(
        (sum, item) => sum + item.qty * item.rate,
        0
    );

    const tax = subtotal * TAX_RATE;
    const total = subtotal + tax;
    {/* QR Upload */ }
    const handleQrUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            setQrImage(imageURL);
        }
    };
    {/* Data passing to clients invoice */ }
    const navigate = useNavigate();

    const [invoiceData, setInvoiceData] = useState({
        company: {
            name: "",
            address1: "",
            city: "",
            country: ""
        },
        billTo: {
            name: "",
            company: "",
            address: "",
            city: "",
            country: ""
        },
        invoiceInfo: {
            invoiceNo: "",
            invoiceDate: "",
            dueDate: ""
        },
        payment: {
            accountNo: "",
            accountName: "",
            ifsc: ""
        },
        notes: "",
        terms: ""
    });
    {/* Validation Form */ }
    const validateForm = () => {
        if (
            !invoiceData.company.name ||
            !invoiceData.billTo.name ||
            !invoiceData.invoiceInfo.invoiceNo ||
            !invoiceData.invoiceInfo.invoiceDate ||
            !invoiceData.invoiceInfo.dueDate ||
            items.length === 0 ||
            items.some(item => !item.name || item.qty <= 0 || item.rate <= 0)
        ) {
            alert("Please fill all the fields before generating invoice");
            return false;
        }
        return true;
    };


    return (
        <>
            <div className="container-fluid p-2 bg-success-subtle">
                <div className="container mt-4 d-flex justify-content-center">
                    <h2
                        className="text-center w-35 px-3 py-2 rounded"
                        style={{ backgroundColor: "#0a1172", color: "#fff" }}
                    >
                        INVOICE GENERATOR
                    </h2>
                </div>
            </div>
            <div className="container-fluid p-2 bg-success-subtle">
                <div className="container mt-5 bg-light rounded-4 p-5 border border-3 border-secondary">
                    <div className="row align-items-center gy-3">

                        <div className="col-12 col-md-8 d-flex align-items-center gap-3 gap-md-4 justify-content-center justify-content-md-start">

                            {/* Uploadable Logo */}
                            <div
                                style={{ cursor: "pointer" }}
                                onClick={handleLogoClick}
                            >
                                <img
                                    src={logoPreview}
                                    alt="Company Logo"
                                    className="img-fluid rounded"
                                    style={{
                                        width: "100px",
                                        height: "100px",
                                        objectFit: "contain",
                                        backgroundColor: "#0a1172",
                                        padding: "10px",
                                    }}
                                />

                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleLogoChange}
                                    className="d-none"
                                />
                            </div>

                            {/* Upload Text */}
                            <div className="text-center text-md-start">
                                <h5 className="fw-bold mb-1">Upload Your Company's LOGO</h5>
                                <p className="text-muted mb-0 fs-6 fs-md-5">
                                    120 x 120 pixels
                                </p>
                            </div>
                        </div>

                        {/* Right Side */}
                        <div className="col-12 col-md-4 text-center text-md-end">
                            <h1 className="fw-bold" style={{ color: "#0a1172" }}>
                                INVOICE
                            </h1>
                        </div>

                    </div>

                    {/* Company Details */}
                    <div className="row mt-4">
                        <div className="col-md-8">
                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="Star Tech Solutions"
                                value={invoiceData.company.name}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        company: { ...invoiceData.company, name: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="No. 128, Techno Park Road, Anna Nagar"
                                value={invoiceData.company.address1}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        company: { ...invoiceData.company, address1: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="Chennai, Tamil Nadu"
                                value={invoiceData.company.city}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        company: { ...invoiceData.company, city: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control bg-success-subtle fs-5"
                                placeholder="India"
                                value={invoiceData.company.country}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        company: { ...invoiceData.company, country: e.target.value }
                                    })
                                }
                            />
                        </div>
                    </div>

                    <hr />
                    {/* Bill To & Invoice Info */}
                    <div className="row mt-4">

                        {/* Left : Bill To */}
                        <div className="col-md-7">
                            <h3 className="fw-bold mb-3" style={{ color: "#0a1172" }}>
                                Bill To:
                            </h3>

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="Alex Johnson"
                                value={invoiceData.billTo.name}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        billTo: { ...invoiceData.billTo, name: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="Star Tech Solutions Pvt Ltd"
                                value={invoiceData.billTo.company}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        billTo: { ...invoiceData.billTo, company: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="45, MG Road"
                                value={invoiceData.billTo.address}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        billTo: { ...invoiceData.billTo, address: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control mb-3 bg-success-subtle fs-5"
                                placeholder="Hyderabad"
                                value={invoiceData.billTo.city}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        billTo: { ...invoiceData.billTo, city: e.target.value }
                                    })
                                }
                            />

                            <input
                                type="text"
                                className="form-control bg-success-subtle fs-5"
                                placeholder="India"
                                value={invoiceData.billTo.country}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        billTo: { ...invoiceData.billTo, country: e.target.value }
                                    })
                                }
                            />
                        </div>

                        {/* Right : Invoice Details */}
                        <div className="col-md-5">
                            <div className="row mb-3 align-items-center mt-5">
                                <div className="col-6 fw-bold fs-5">Invoice# :</div>
                                <div className="col-6">
                                    <input
                                        type="text"
                                        className="form-control bg-success-subtle fs-5"
                                        placeholder="INV-1023"
                                        value={invoiceData.invoiceInfo.invoiceNo}
                                        onChange={(e) =>
                                            setInvoiceData({
                                                ...invoiceData,
                                                invoiceInfo: {
                                                    ...invoiceData.invoiceInfo,
                                                    invoiceNo: e.target.value
                                                }
                                            })
                                        }
                                    />
                                </div>
                            </div>

                            <div className="row mb-3 align-items-center">
                                <div className="col-6 fw-bold fs-5">Invoice Date :</div>
                                <div className="col-6">
                                    <input
                                        type="date"
                                        className="form-control bg-success-subtle fs-5"
                                        value={invoiceData.invoiceInfo.invoiceDate}
                                        onChange={(e) =>
                                            setInvoiceData({
                                                ...invoiceData,
                                                invoiceInfo: {
                                                    ...invoiceData.invoiceInfo,
                                                    invoiceDate: e.target.value
                                                }
                                            })
                                        }
                                    />
                                </div>
                            </div>

                            <div className="row mb-3 align-items-center">
                                <div className="col-6 fw-bold fs-5">Due Date :</div>
                                <div className="col-6">
                                    <input
                                        type="date"
                                        className="form-control bg-success-subtle fs-5"
                                        value={invoiceData.invoiceInfo.dueDate}
                                        onChange={(e) =>
                                            setInvoiceData({
                                                ...invoiceData,
                                                invoiceInfo: {
                                                    ...invoiceData.invoiceInfo,
                                                    dueDate: e.target.value
                                                }
                                            })
                                        }
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                    <hr />
                    {/* Items Table Section */}
                    <div className="row mt-5">
                        <div className="col-12">

                            {/* Header */}
                            <div
                                className="row text-white fw-bold fs-5"
                                style={{ backgroundColor: "#0a1172" }}
                            >
                                <div className="col-5 p-3">Item Name & Description</div>
                                <div className="col-2 p-3 text-center">Qty</div>
                                <div className="col-2 p-3 text-center">Rate</div>
                                <div className="col-3 p-3 text-center">Amount</div>
                            </div>

                            {/* Rows */}
                            {items.map((item, index) => (
                                <div
                                    key={index}
                                    className="row border border-top-0 bg-success-subtle align-items-center"
                                >
                                    {/* Item Name & Description */}
                                    <div className="col-5 p-3">
                                        <input
                                            type="text"
                                            className="form-control mb-2 fs-5"
                                            placeholder="Enter item name"
                                            value={item.name}
                                            onChange={(e) =>
                                                handleItemChange(index, "name", e.target.value)
                                            }
                                        />
                                        <small className="text-muted">
                                            Professional IT service or product description
                                        </small>
                                    </div>

                                    {/* Quantity */}
                                    <div className="col-2 p-3 text-center">
                                        <input
                                            type="number"
                                            min="1"
                                            className="form-control text-center fs-5"
                                            value={item.qty}
                                            onChange={(e) =>
                                                handleItemChange(
                                                    index,
                                                    "qty",
                                                    Math.max(1, Number(e.target.value))
                                                )
                                            }
                                        />
                                    </div>

                                    {/* Rate */}
                                    <div className="col-2 p-3 text-center">
                                        <input
                                            type="number"
                                            min="0"
                                            className="form-control text-center fs-5"
                                            value={item.rate}
                                            onChange={(e) =>
                                                handleItemChange(
                                                    index,
                                                    "rate",
                                                    Math.max(0, Number(e.target.value))
                                                )
                                            }
                                        />
                                    </div>

                                    {/* Amount */}
                                    <div className="col-3 p-3 fw-bold fs-5 d-flex justify-content-between align-items-center">
                                        ₹ {(item.qty * item.rate).toFixed(2)}

                                        {items.length > 1 && (
                                            <span
                                                style={{
                                                    cursor: "pointer",
                                                    color: "red",
                                                    fontSize: "20px"
                                                }}
                                                onClick={() => removeItem(index)}
                                                title="Remove item"
                                            >
                                                x
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}

                            {/* Add Item */}
                            <div
                                className="mt-3 fw-bold fs-5"
                                style={{ color: "#0a1172", cursor: "pointer" }}
                                onClick={addItem}
                            >
                                + Add Line Item
                            </div>
                        </div>

                    </div>

                    {/* Summary Section */}
                    <div className="row mt-5 justify-content-end">
                        <div className="col-md-4">

                            {/* Sub Total */}
                            <div className="d-flex justify-content-between mb-3">
                                <span className="fw-semibold fs-5">Sub Total</span>
                                <span className="fw-bold fs-5">₹ {subtotal.toFixed(2)}</span>
                            </div>

                            {/* Tax */}
                            <div className="d-flex justify-content-between mb-3">
                                <span className="fw-semibold fs-5">GST (18%)</span>
                                <span className="fw-bold fs-5">₹ {tax.toFixed(2)}</span>
                            </div>

                            <hr />

                            {/* Grand Total */}
                            <div className="d-flex justify-content-between align-items-center mt-3">
                                <span
                                    className="fw-bold fs-4"
                                    style={{ color: "#0a1172" }}
                                >
                                    Grand Total
                                </span>

                                <div
                                    className="fw-bold fs-4 px-4 py-2 rounded text-white"
                                    style={{ backgroundColor: "#0a1172" }}
                                >
                                    ₹ {total.toFixed(2)}
                                </div>
                            </div>

                        </div>
                    </div>
                    <hr />
                    <div className="row">
                        <div className="col-md-6">
                            <h3 className="fw-bold mb-3" style={{ color: "#0a1172" }}>
                                Notes
                            </h3>

                            <textarea
                                className="form-control mb-4 bg-success-subtle fs-5 border border-1 border-secondary"
                                placeholder="It was great doing business with you."
                                rows={3}
                                value={invoiceData.notes}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        notes: e.target.value
                                    })
                                }
                            />
                        </div>
                    </div>

                    <hr />
                    <div className="row">
                        <div className="col-md-6">
                            <h3 className="fw-bold mb-3" style={{ color: "#0a1172" }}>
                                Terms & Conditions
                            </h3>

                            <textarea
                                className="form-control bg-success-subtle fs-5 border border-1 border-secondary"
                                placeholder="Please make the payment by the due date."
                                rows={3}
                                value={invoiceData.terms}
                                onChange={(e) =>
                                    setInvoiceData({
                                        ...invoiceData,
                                        terms: e.target.value
                                    })
                                }
                            />
                        </div>
                    </div>

                    <hr />
                    {/* Payment Information */}
                    <div className="container my-4">

                        {/* Header Row */}
                        <div
                            className="d-flex align-items-center gap-3"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowPayment(!showPayment)}
                        >
                            <span
                                className="d-flex justify-content-center align-items-center rounded-circle"
                                style={{
                                    width: "28px",
                                    height: "28px",
                                    backgroundColor: "#0a1172",
                                    color: "#fff",
                                    fontSize: "18px",
                                    fontWeight: "bold"
                                }}
                            >
                                {showPayment ? "-" : "+"}
                            </span>

                            <h5 className="mb-0 fw-bold" style={{ color: "#0a1172" }}>
                                Add Payment Information
                            </h5>
                        </div>

                        {/* Toggle Content */}
                        {showPayment && (
                            <div className="mt-4">

                                {/* Account Number */}
                                <div className="row mb-3 align-items-center">
                                    <label className="col-md-3 fw-semibold fs-5">
                                        Account Number
                                    </label>
                                    <div className="col-md-9">
                                        <input
                                            type="text"
                                            className="form-control bg-success-subtle fs-5"
                                            placeholder="123456789012"
                                            value={invoiceData.payment.accountNo}
                                            onChange={(e) =>
                                                setInvoiceData({
                                                    ...invoiceData,
                                                    payment: {
                                                        ...invoiceData.payment,
                                                        accountNo: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                    </div>
                                </div>

                                {/* Account Name */}
                                <div className="row mb-3 align-items-center">
                                    <label className="col-md-3 fw-semibold fs-5">
                                        Account Name
                                    </label>
                                    <div className="col-md-9">
                                        <input
                                            type="text"
                                            className="form-control bg-success-subtle fs-5"
                                            placeholder="Star Tech Solutions"
                                            value={invoiceData.payment.accountName}
                                            onChange={(e) =>
                                                setInvoiceData({
                                                    ...invoiceData,
                                                    payment: {
                                                        ...invoiceData.payment,
                                                        accountName: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                    </div>
                                </div>

                                {/* IFSC */}
                                <div className="row mb-4 align-items-center">
                                    <label className="col-md-3 fw-semibold fs-5">
                                        IFSC Code
                                    </label>
                                    <div className="col-md-9">
                                        <input
                                            type="text"
                                            className="form-control bg-success-subtle fs-5"
                                            placeholder="SBIN0001234"
                                            value={invoiceData.payment.ifsc}
                                            onChange={(e) =>
                                                setInvoiceData({
                                                    ...invoiceData,
                                                    payment: {
                                                        ...invoiceData.payment,
                                                        ifsc: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                    </div>
                                </div>

                                {/* QR Upload */}
                                <div className="row align-items-center">

                                    {/* QR Preview / Upload */}
                                    <div className="col-md-3 text-center">
                                        <label style={{ cursor: "pointer" }}>
                                            <img
                                                src={qrImage || uploadimg}
                                                alt="QR Code"
                                                className="img-fluid rounded"
                                                style={{
                                                    width: "100px",
                                                    height: "100px",
                                                    objectFit: "contain",
                                                    backgroundColor: "#0a1172",
                                                    padding: "10px",
                                                }}
                                            />

                                            <input
                                                type="file"
                                                accept="image/*"
                                                hidden
                                                onChange={handleQrUpload}
                                            />
                                        </label>
                                    </div>

                                    <div className="col-md-9">
                                        <h5 className="fw-bold" style={{ color: "#0a1172" }}>
                                            Upload QR Scan Code
                                        </h5>
                                        <p className="mb-1 fw-semibold">
                                            For quick & easy payment
                                        </p>
                                        <small className="text-muted">
                                            120 x 120 pixels (PNG / JPG)
                                        </small>
                                    </div>
                                </div>

                            </div>
                        )}
                    </div>

                    <hr />
                    <div className="container my-4">

                        {/* Header Row */}
                        <div
                            className="d-flex align-items-center gap-3"
                            style={{ cursor: "pointer" }}
                            onClick={() => setShowCustomize(!showCustomize)}
                        >
                            <span
                                className="d-flex justify-content-center align-items-center rounded-circle"
                                style={{
                                    width: "28px",
                                    height: "28px",
                                    backgroundColor: "#0a1172",
                                    color: "#fff",
                                    fontSize: "18px",
                                    fontWeight: "bold"
                                }}
                            >
                                {showCustomize ? "-" : "+"}
                            </span>

                            <h5 className="mb-0 fw-bold" style={{ color: "#0a1172" }}>
                                Customize your Invoice
                            </h5>
                        </div>

                        {/* Toggle Content */}
                        {showCustomize && (
                            <>
                                <div className="mt-4">

                                    {/* Choose Template */}
                                    <div className="row mb-3 align-items-center">
                                        <label className="col-md-3 fw-semibold fs-5">
                                            Choose Template :
                                        </label>
                                        <div className="col-md-9 d-flex gap-4">
                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    name="template"
                                                    defaultChecked
                                                />
                                                <label className="form-check-label">
                                                    Standard
                                                </label>
                                            </div>

                                            <div className="form-check">
                                                <input
                                                    className="form-check-input"
                                                    type="radio"
                                                    name="template"
                                                />
                                                <label className="form-check-label">
                                                    Grand
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="row mb-3 align-items-center">
                                        <label className="col-md-3 fw-semibold fs-5">
                                            Primary Color Code :
                                        </label>
                                        <div className="col-md-9">
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control bg-success-subtle"
                                                    defaultValue="#11176f"
                                                />
                                                <span className="input-group-text bg-success-subtle">
                                                    <div style={colorWheelStyle}></div>
                                                </span>
                                            </div>
                                        </div>
                                    </div>


                                    <div className="row mb-3 align-items-center">
                                        <label className="col-md-3 fw-semibold fs-5">
                                            Secondary Color Code :
                                        </label>
                                        <div className="col-md-9">
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control bg-success-subtle"
                                                    defaultValue="#70ff56"
                                                />
                                                <span className="input-group-text bg-success-subtle">
                                                    <div style={colorWheelStyle}></div>
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tertiary color */}
                                    <div className="row mb-3 align-items-center">
                                        <label className="col-md-3 fw-semibold fs-5">
                                            Tertiary Color Code :
                                        </label>
                                        <div className="col-md-9">
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control bg-success-subtle"
                                                    defaultValue="#edfff0"
                                                />
                                                <span className="input-group-text bg-success-subtle">
                                                    <div style={colorWheelStyle}></div>
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                    {/* Text inside primary color */}
                                    <div className="row mb-4 align-items-center">
                                        <label className="col-md-3 fw-semibold fs-5">
                                            Text Inside Primary Color :
                                        </label>
                                        <div className="col-md-9">
                                            <div className="input-group">
                                                <input
                                                    type="text"
                                                    className="form-control bg-success-subtle"
                                                    defaultValue="#ffffff"
                                                />
                                                <span className="input-group-text bg-success-subtle">
                                                    <div style={colorWheelStyle}></div>
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                </div>
                            </>
                        )}
                        {/* Divider */}
                        <hr />

                        {/* Bottom Buttons */}
                        <div className="d-flex flex-column flex-md-row justify-content-center align-items-center gap-3 gap-md-4 my-4">
                            <button
                                type="button"
                                className="btn bg-success-subtle px-4 px-md-5 fs-6 fs-md-5 fw-semibold w-100 w-md-auto"
                            >
                                Preview
                            </button>

                            <button
                                className="btn px-4 px-md-5 fs-6 fs-md-5 fw-semibold w-100 w-md-auto"
                                style={{ backgroundColor: "#0a1172", color: "#fff" }}
                                onClick={() => {
                                    if (validateForm()) {
                                        navigate("/clientsinvoice", {
                                            state: {
                                                invoiceData,
                                                items,
                                                subtotal,
                                                tax,
                                                total,
                                                logoPreview,
                                                qrImage
                                            }
                                        });
                                    }
                                }}
                            >
                                Generate Invoice
                            </button>

                        </div>

                    </div>
                </div>
            </div>
        </>
    );
}

export default InvoiceGenerator;

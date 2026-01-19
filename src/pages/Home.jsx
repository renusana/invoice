// Home page

import { Link } from "react-router-dom";
import bannerimg from "../assets/images/bannerimg.png";
import pluswhite from "../assets/images/pluswhite.png";
import paintimg from "../assets/images/paintimg.png";
import creditcard from "../assets/images/creditcardimg.png";
import customerimg from "../assets/images/customerimg.png";
import "./Home.css"

function Home() {
    return (
        <>
            <section className="banner-section d-flex align-items-center">
                <div className="container">
                    <div className="row align-items-center">

                        {/* Left Content */}
                        <div className="col-lg-6 col-md-12 mb-4 mb-lg-0">
                            <h1 className="banner-title">
                                No-cost Invoice Generator.
                            </h1>

                            <p className="banner-text mt-4">
                                Showcase your value by crafting a custom online invoice with the
                                Vetri IT Systems Invoice Generator, or use a professional template.
                            </p>

                            <Link to="/invoicegenerator" className="btn mt-4 generate">
                                Generate Now
                            </Link>
                        </div>

                        {/* Right Image */}
                        <div className="col-lg-6 col-md-12 text-center">
                            <img
                                src={bannerimg}
                                alt="Invoice Preview"
                                className="img-fluid banner-image"
                            />
                        </div>

                    </div>
                </div>
            </section>
            {/* Invoice CTA */}
            <div className="text-center my-5">

                {/* Outline Button */}
                <Link to="/invoicegenerator"
                    className="btn btn-outline d-inline-flex align-items-center px-4 py-3"
                    style={{ gap: "16px", backgroundColor: "#0a1172", color: "#fff" }}
                >

                    {/* Image Icon */}
                    <img
                        src={pluswhite}
                        alt="Add"
                        width="30"
                        height="30"
                    />

                    {/* Divider */}
                    <span
                        className="border-start"
                        style={{ height: "40px" }}
                    ></span>

                    {/* Text */}
                    <span className="fw-semibold fs-5 text-start">
                        Generate New <br /> Invoice
                    </span>

                </Link>

                {/* Paragraph */}
                <p className="mt-4 fs-5 fw-medium text-dark">
                    Creating stunning invoices and getting paid has never been easier.
                    <br />
                    Give it a try yourself!
                </p>
            </div>
            {/* Features Section */}
            <section className="py-5 mb-3" style={{ backgroundColor: "#f8fff8" }}>
                <div className="container">
                    <div className="row text-center">

                        {/* Column 1 */}
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <div className="d-flex flex-column align-items-center px-3">
                                <img
                                    src={paintimg}
                                    alt="Customize Invoice"
                                    className="mb-3"
                                    width="80"
                                    height="80"
                                />
                                <h5 className="fw-bold">Customize Your Invoice</h5>
                                <p className="text-dark fs-5">
                                    Select a template and customize your invoice to showcase your brand.
                                </p>
                            </div>
                        </div>

                        {/* Column 2 */}
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <div className="d-flex flex-column align-items-center px-3">
                                <img
                                    src={creditcard}
                                    alt="Online Payments"
                                    className="mb-3"
                                    width="80"
                                    height="80"
                                />
                                <h5 className="fw-bold">Receive Payments Online</h5>
                                <p className="text-dark fs-5">
                                    Set up a payment gateway to effortlessly collect online payments from your customers.
                                </p>
                            </div>
                        </div>

                        {/* Column 3 */}
                        <div className="col-12 col-md-6 col-lg-4 mb-4">
                            <div className="d-flex flex-column align-items-center px-3">
                                <img
                                    src={customerimg}
                                    alt="Client Management"
                                    className="mb-3"
                                    width="80"
                                    height="80"
                                />
                                <h5 className="fw-bold">Client Management System</h5>
                                <p className="text-dark fs-5">
                                    The system tracks payments and due dates, notifying users of overdue invoices.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

        </>
    );
}

export default Home;

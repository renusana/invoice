// To render the all pages amd components

// To render all pages and components

import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Home from "./pages/Home.jsx";
import Client from "./pages/Client.jsx";
import Invoices from "./pages/Invoices.jsx";
import Navbar from "./components/Navbar.jsx";
import NewClient from "./pages/NewClient.jsx";
import "./App.css";
import InvoiceGenerator from "./pages/InvoiceGenerator.jsx";
import ClientsInvoice from "./pages/ClientsInvoice.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Protected Routes */}
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
            </>
          }
        />

        <Route
          path="/client"
          element={
            <>
              <Navbar />
              <Client />
            </>
          }
        />

        <Route
          path="/invoices"
          element={
            <>
              <Navbar />
              <Invoices />
            </>
          }
        />

        <Route
          path="/newclient"
          element={
            <>
              <Navbar />
              <NewClient />
            </>
          }
        />
        <Route
          path="/invoicegenerator"
          element={
            <>
              <Navbar />
              <InvoiceGenerator />
            </>
          }
        />
        <Route
          path="/clientsinvoice"
          element={
            <>
              <Navbar />
              <ClientsInvoice />
            </>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

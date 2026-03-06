import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import { Button } from "@mui/material";
import AddInvoice from "../components/AddInvoice";
import InvoiceList from "../components/InvoiceList";
import { getAllInvoices } from "../Services/api";

const Home = () => {
  const [addInvoice, setAddInvoice] = useState(false);
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchInvoices = async () => {
    setLoading(true);
    try {
      const response = await getAllInvoices();
      if (response.data) {
        setInvoices(response.data);
      }
    } catch (error) {
      console.log("Error fetching invoices:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInvoices();
  }, []);

  const toggleInvoice = () => {
    setAddInvoice(true);
  };

  const handleInvoiceAdded = () => {
    setAddInvoice(false);
    fetchInvoices();
  };

  return (
    <>
      <Header />
      <div className="m-6 sm:m-12 md:m-20 flex flex-col items-start gap-3 w-full max-w-6xl">
        <p className="text-2xl sm:text-3xl md:text-4xl mb-5">Invoices</p>
        {!addInvoice && (
          <Button variant="contained" onClick={() => toggleInvoice()}>
            Add Invoice
          </Button>
        )}
        {addInvoice && <AddInvoice onInvoiceAdded={handleInvoiceAdded} />}

        <InvoiceList
          invoices={invoices}
          loading={loading}
          onRefresh={fetchInvoices}
        />
      </div>
    </>
  );
};

export default Home;

import React, { useState } from "react";
import { TextField, Button, Alert } from "@mui/material";
import { saveInvoice } from "../Services/api";

const defaultObj = {
  vendor: "",
  product: "",
  amount: 0,
  date: "",
  action: "pending",
};
const AddInvoice = ({ onInvoiceAdded }) => {
  const [invoice, setInvoice] = useState(defaultObj);
  const [message, setMessage] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const onValueChange = (e) => {
    setInvoice({ ...invoice, [e.target.name]: e.target.value }); //spread for not overriting previous values
  };

  const addNewInvoice = async () => {
    if (
      !invoice.vendor ||
      !invoice.product ||
      !invoice.amount ||
      !invoice.date
    ) {
      setMessage({ type: "error", text: "Please fill all fields" });
      return;
    }

    setLoading(true);
    try {
      const response = await saveInvoice({
        ...invoice,
        amount: Number(invoice["amount"]),
      });
      if (response.status === 201 || response.data?.id) {
        setMessage({ type: "success", text: "Invoice added successfully!" });
        setInvoice(defaultObj);
        setTimeout(() => {
          setMessage({ type: "", text: "" });
          if (onInvoiceAdded) onInvoiceAdded();
        }, 1500);
      } else {
        setMessage({ type: "error", text: "Failed to add invoice" });
      }
    } catch (error) {
      setMessage({
        type: "error",
        text: error.message || "Error adding invoice",
      });
    } finally {
      setLoading(false);
    }
  };
  return (
    <>
      <p className="mt-2 text-2xl">Add Invoice</p>
      {message.text && (
        <Alert severity={message.type} className="mb-4">
          {message.text}
        </Alert>
      )}
      <div className="flex flex-col sm:flex-row gap-4 w-full">
        <TextField
          variant="standard"
          name="vendor"
          placeholder="Enter vendor name"
          onChange={(e) => onValueChange(e)}
          value={invoice.vendor}
          className="flex-1"
          autoComplete="off"
          disabled={loading}
        />

        <TextField
          variant="standard"
          name="product"
          placeholder="Enter product name"
          onChange={(e) => onValueChange(e)}
          value={invoice.product}
          className="flex-1"
          autoComplete="off"
          disabled={loading}
        />

        <TextField
          variant="standard"
          name="amount"
          placeholder="Enter ammount(in Rs)"
          onChange={(e) => onValueChange(e)}
          value={invoice.amount}
          type="number"
          className="flex-1"
          autoComplete="off"
          disabled={loading}
        />

        <TextField
          variant="standard"
          name="date"
          placeholder="Date"
          onChange={(e) => onValueChange(e)}
          value={invoice.date}
          type="date"
          className="flex-1"
          autoComplete="off"
          disabled={loading}
        />

        <Button
          variant="contained"
          onClick={() => addNewInvoice()}
          className="sm:whitespace-nowrap"
          disabled={loading}
        >
          {loading ? "Adding..." : "Add Invoice"}
        </Button>
      </div>
    </>
  );
};

export default AddInvoice;

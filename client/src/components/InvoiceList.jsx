import React from "react";
import {
  Card,
  CardContent,
  Button,
  Box,
  Chip,
  CircularProgress,
} from "@mui/material";
import { deleteInvoice, updateInvoice } from "../Services/api";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const InvoiceList = ({ invoices, loading, onRefresh }) => {
  const [actionLoading, setActionLoading] = React.useState(null);

  const handleMarkDone = async (id, invoice) => {
    setActionLoading(id);
    try {
      await updateInvoice(id, { ...invoice, action: "completed" });
      onRefresh();
    } catch (error) {
      console.log("Error updating invoice:", error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      setActionLoading(id);
      try {
        await deleteInvoice(id);
        onRefresh();
      } catch (error) {
        console.log("Error deleting invoice:", error);
      } finally {
        setActionLoading(null);
      }
    }
  };

  if (loading) {
    return (
      <Box className="flex justify-center items-center py-10">
        <CircularProgress />
      </Box>
    );
  }

  if (invoices.length === 0) {
    return (
      <Box className="text-center py-10 text-gray-500">
        <p>No invoices yet. Add one to get started!</p>
      </Box>
    );
  }

  return (
    <div className="mt-8 w-full">
      <h2 className="text-2xl font-bold mb-5">Your Invoices</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {invoices.map((invoice) => (
          <Card key={invoice.id} className="hover:shadow-lg transition-shadow">
            <CardContent>
              <Box className="mb-3">
                <p className="text-sm text-gray-600">Vendor</p>
                <p className="text-lg font-semibold text-gray-800">
                  {invoice.vendor}
                </p>
              </Box>

              <Box className="mb-3">
                <p className="text-sm text-gray-600">Product</p>
                <p className="text-lg font-semibold text-gray-800">
                  {invoice.product}
                </p>
              </Box>

              <Box className="flex justify-between items-center mb-3">
                <div>
                  <p className="text-sm text-gray-600">Amount</p>
                  <p className="text-xl font-bold text-green-600">
                    ₹ {invoice.amount}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date</p>
                  <p className="text-sm font-semibold">{invoice.date}</p>
                </div>
              </Box>

              <Box className="mb-4">
                <Chip
                  label={invoice.action}
                  color={invoice.action === "completed" ? "success" : "warning"}
                  size="small"
                  variant="outlined"
                />
              </Box>

              <Box className="flex gap-2 w-full">
                {invoice.action !== "completed" && (
                  <Button
                    variant="contained"
                    color="success"
                    size="small"
                    startIcon={<CheckCircleIcon />}
                    onClick={() => handleMarkDone(invoice.id, invoice)}
                    disabled={actionLoading === invoice.id}
                    className="flex-1"
                  >
                    {actionLoading === invoice.id ? "..." : "Done"}
                  </Button>
                )}
                <Button
                  variant="outlined"
                  color="error"
                  size="small"
                  startIcon={<DeleteIcon />}
                  onClick={() => handleDelete(invoice.id)}
                  disabled={actionLoading === invoice.id}
                  className="flex-1"
                >
                  {actionLoading === invoice.id ? "..." : "Delete"}
                </Button>
              </Box>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default InvoiceList;

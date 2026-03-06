package com.invoicehandler.server.service;

import com.invoicehandler.server.entity.Invoice;
import com.invoicehandler.server.repository.InvoiceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class InvoiceService {

    @Autowired
    private InvoiceRepository invoiceRepository;

    /**
     * Save a new invoice
     */
    public Invoice saveInvoice(Invoice invoice) {
        return invoiceRepository.save(invoice);
    }

    /**
     * Get all invoices
     */
    public List<Invoice> getAllInvoices() {
        return invoiceRepository.findAll();
    }

    /**
     * Get invoice by ID
     */
    public Optional<Invoice> getInvoiceById(Long id) {
        return invoiceRepository.findById(id);
    }

    /**
     * Get invoices by status/action
     */
    public List<Invoice> getInvoicesByAction(String action) {
        return invoiceRepository.findByActionOrderByCreatedAtDesc(action);
    }

    /**
     * Get invoices by vendor
     */
    public List<Invoice> getInvoicesByVendor(String vendor) {
        return invoiceRepository.findByVendor(vendor);
    }

    /**
     * Update invoice
     */
    public Invoice updateInvoice(Long id, Invoice invoiceDetails) {
        Optional<Invoice> invoice = invoiceRepository.findById(id);
        if (invoice.isPresent()) {
            Invoice invoiceToUpdate = invoice.get();
            invoiceToUpdate.setVendor(invoiceDetails.getVendor());
            invoiceToUpdate.setProduct(invoiceDetails.getProduct());
            invoiceToUpdate.setAmount(invoiceDetails.getAmount());
            invoiceToUpdate.setDate(invoiceDetails.getDate());
            invoiceToUpdate.setAction(invoiceDetails.getAction());
            return invoiceRepository.save(invoiceToUpdate);
        }
        return null;
    }

    /**
     * Delete invoice
     */
    public boolean deleteInvoice(Long id) {
        if (invoiceRepository.existsById(id)) {
            invoiceRepository.deleteById(id);
            return true;
        }
        return false;
    }
}

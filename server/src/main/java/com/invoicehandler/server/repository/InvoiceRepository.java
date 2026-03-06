package com.invoicehandler.server.repository;

import com.invoicehandler.server.entity.Invoice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface InvoiceRepository extends JpaRepository<Invoice, Long> {
    List<Invoice> findByAction(String action);

    List<Invoice> findByVendor(String vendor);

    List<Invoice> findByActionOrderByCreatedAtDesc(String action);
}

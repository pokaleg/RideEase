package uhaul.backend.service;

import jakarta.transaction.Transactional;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import uhaul.backend.dto.TransactionDTO;
import uhaul.backend.factory.TransactionDTOFactory;
import uhaul.backend.model.BookingAssignment;
import uhaul.backend.model.Transaction;
import uhaul.backend.repository.BookingRepository;
import uhaul.backend.repository.TransactionRepository;

import java.util.List;

@Service
@Transactional
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private BookingRepository bookingRepository;

    // When the customer clicks on the makeTransaction it will complete the
    // transaction
    // It will retrieve the transaction from db and update it.
    public TransactionDTO makeTransaction(Integer transactionID) {
        Transaction transaction = transactionRepository.findById(transactionID).orElse(null);

        if (transaction == null) {
            return null;
        }
        if (transaction.getTransactionStatus().equals("SUCCESS")) {
            return null;
        }
        transaction.setTransactionStatus("SUCCESS");

        try {
            transactionRepository.save(transaction);
        } catch (Exception e) {
            throw new RuntimeException("Transaction could not be saved");
        }

        TransactionDTOFactory factory = TransactionDTOFactory.getInstance();
        factory.setTransaction(transaction);
        return factory.create();
    }

    public Transaction getTransactionDetails(Integer transactionId) {
        try {
            return transactionRepository.findById(transactionId).orElse(null);
        } catch (Exception e) {
            throw new RuntimeException("Transaction could not be found", e);
        }
    }

    public List<Transaction> getAllTransactionsDetails(Integer customerID) {
        try {
            return transactionRepository.findAllByBookingAssignment_Customer_UserID(customerID);
        } catch (Exception e) {
            throw new RuntimeException("Transactions could not be found", e);
        }

    }

    public List<Transaction> getAllTransactions() {
        try {
            return transactionRepository.findAll();
        } catch (Exception e) {
            throw new RuntimeException("Transactions could not be found", e);
        }
    }
}

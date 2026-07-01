package uhaul.backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import uhaul.backend.dto.TransactionDTO;
import uhaul.backend.model.Transaction;
import uhaul.backend.service.TransactionService;

import java.util.List;

@RestController
@RequestMapping("/api/v1/customer/payments")
public class PaymentManagementController {

    @Autowired
    private TransactionService transactionService;

    @PostMapping("/")
    ResponseEntity<TransactionDTO> makeTransaction(@RequestParam Integer transactionId) {
        TransactionDTO transactiondto = transactionService.makeTransaction(transactionId);
        if (transactiondto == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        System.out.println(ResponseEntity.status(HttpStatus.OK).body(transactiondto));
        // return ResponseEntity.ok(transactionId);
        return ResponseEntity.status(HttpStatus.OK).body(transactiondto);
    }

    @GetMapping("/")
    ResponseEntity<List<Transaction>> getPayments(@RequestParam Integer customerId) {
        List<Transaction> transactions = transactionService.getAllTransactionsDetails(customerId);
        if (transactions.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(transactions);
    }

    @GetMapping("/payment")
    ResponseEntity<Transaction> getPayment(@RequestParam Integer transactionId) {
        Transaction transaction = transactionService.getTransactionDetails(transactionId);
        if (transaction == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
        return ResponseEntity.status(HttpStatus.OK).body(transaction);
    }

    @GetMapping("/all")
    ResponseEntity<?> getTransactions() {
        try {
            return ResponseEntity.status(HttpStatus.OK).body(transactionService.getAllTransactions());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("No transactions found");
        }
    }

    @ExceptionHandler(RuntimeException.class)
    public ResponseEntity<String> handleRuntimeException(RuntimeException ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(ex.getMessage());
    }

}

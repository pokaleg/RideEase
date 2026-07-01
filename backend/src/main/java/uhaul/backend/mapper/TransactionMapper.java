package uhaul.backend.mapper;

import uhaul.backend.dto.TransactionDTO;
import uhaul.backend.model.Transaction;

public class TransactionMapper {
    public static Transaction mapTo(TransactionDTO transactionDTO) {
        Transaction transaction = new Transaction();
        transaction.setTransactionID(transactionDTO.getTransactionID());
        transaction.setTransactionStatus(transactionDTO.getTransactionStatus());
        transaction.setTransactionType(transactionDTO.getTransactionType());
        transaction.setTransactionDate(transactionDTO.getTransactionDate());
        transaction.setTransactionTime(transactionDTO.getTransactionTime());
        transaction.setAmount(transactionDTO.getAmount());
        return transaction;
    }
}
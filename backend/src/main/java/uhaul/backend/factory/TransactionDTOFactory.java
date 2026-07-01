package uhaul.backend.factory;

import uhaul.backend.dto.TransactionDTO;
import uhaul.backend.model.Transaction;

public class TransactionDTOFactory implements DTOFactory<TransactionDTO> {
    private static TransactionDTOFactory instance;

    private Transaction transaction;

    private TransactionDTOFactory() {
    }

    public static synchronized TransactionDTOFactory getInstance() {
        if (instance == null) {
            instance = new TransactionDTOFactory();
        }
        return instance;
    }

    // method to set the transaction
    public void setTransaction(Transaction transaction) {
        this.transaction = transaction;
    }

    @Override
    public TransactionDTO create() {
        if (transaction == null) {
            throw new IllegalStateException("Transaction must be set before calling create().");
        }
        return new TransactionDTO.Builder()
                .transactionID(transaction.getTransactionID())
                .transactionStatus(transaction.getTransactionStatus())
                .transactionType(transaction.getTransactionType())
                .transactionDate(transaction.getTransactionDate())
                .transactionTime(transaction.getTransactionTime())
                .amount(transaction.getAmount())
                .build();
    }
}
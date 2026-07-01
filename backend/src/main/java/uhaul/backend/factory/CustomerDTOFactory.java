package uhaul.backend.factory;

import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.model.Customer;

public class CustomerDTOFactory implements DTOFactory<CustomerDTO> {
    private static CustomerDTOFactory instance;

    private Customer customer;

    private CustomerDTOFactory() {
    }

    public static synchronized CustomerDTOFactory getInstance() {
        if (instance == null) {
            instance = new CustomerDTOFactory();
        }
        return instance;
    }

    // method to set the Customer for DTO creation
    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    @Override
    public CustomerDTO create() {
        if (customer == null) {
            throw new IllegalStateException("Customer must be set before creating CustomerDTO.");
        }
        return new CustomerDTO.Builder()
                .userID(customer.getUserID())
                .name(customer.getName())
                .emailID(customer.getEmailID())
                .password(customer.getPassword())
                .drivingLicenseID(customer.getDrivingLicenseID())
                .token(customer.getToken())
                .build();
    }
}
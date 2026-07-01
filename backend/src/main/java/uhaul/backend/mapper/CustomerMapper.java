package uhaul.backend.mapper;

import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.model.Customer;

public class CustomerMapper {
    public static Customer mapTo(CustomerDTO customerDTO) {
        Customer customer = new Customer();
        customer.setUserID(customerDTO.getUserID());
        customer.setName(customerDTO.getName());
        customer.setEmailID(customerDTO.getEmailID());
        customer.setPassword(customerDTO.getPassword());
        customer.setDrivingLicenseID(customerDTO.getDrivingLicenseID());
        customer.setToken(customerDTO.getToken());
        return customer;
    }
}
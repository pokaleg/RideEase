package uhaul.backend.command;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.mapper.CustomerMapper;
import uhaul.backend.model.Customer;
import uhaul.backend.repository.CustomerRepository;

@Component
public class UserRegistrationCommand implements Command {

    @Autowired
    private CustomerRepository customerRepository;

    @Override
    public void execute(CustomerDTO customerDTO) {
        // TODO Auto-generated method stub
        Customer customer = CustomerMapper.mapTo(customerDTO);
        customer.setRole("customer");
        customer.setToken(null); // Users don't need tokens
        customerRepository.save(customer);
    }

}

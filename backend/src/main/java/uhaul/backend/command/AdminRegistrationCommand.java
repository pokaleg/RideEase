package uhaul.backend.command;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.mapper.CustomerMapper;
import uhaul.backend.model.Customer;
import uhaul.backend.repository.CustomerRepository;

@Component
public class AdminRegistrationCommand implements Command {

    @Autowired
    private CustomerRepository customerRepository;

    @Override
    public void execute(CustomerDTO customerDTO) {
        // TODO Auto-generated method stub
        if (!"UHAUL2024".equals(customerDTO.getToken())) {
            throw new RuntimeException("Invalid token for Admin registration.");
        }
        Customer customer = CustomerMapper.mapTo(customerDTO);
        customer.setRole("admin");
        customer.setToken("UHAUL2024");
        customerRepository.save(customer);
    }

}

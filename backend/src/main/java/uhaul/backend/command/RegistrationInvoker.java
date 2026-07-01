package uhaul.backend.command;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;

import uhaul.backend.dto.CustomerDTO;

@Component
public class RegistrationInvoker {

    @Autowired
    private UserRegistrationCommand userRegistrationCommand;

    @Autowired
    private AdminRegistrationCommand adminRegistrationCommand;

    public void register(CustomerDTO customerDTO) {
        if (customerDTO.getToken() != null && !customerDTO.getToken().isEmpty()) {
            adminRegistrationCommand.execute(customerDTO);
        } else {
            userRegistrationCommand.execute(customerDTO);
        }
    }

}

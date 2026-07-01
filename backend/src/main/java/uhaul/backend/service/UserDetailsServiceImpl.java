package uhaul.backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import uhaul.backend.command.RegistrationInvoker;
import uhaul.backend.dto.CustomerDTO;
import uhaul.backend.mapper.CustomerMapper;
import uhaul.backend.model.Customer;
import uhaul.backend.model.User;
import uhaul.backend.repository.CustomerRepository;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;
import java.util.zip.DataFormatException;

@Service
public class UserDetailsServiceImpl implements UserDetailsService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private RegistrationInvoker registrationInvoker;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        Customer customer = customerRepository.findByEmailID(username)
                .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        List<GrantedAuthority> authorities = Arrays.stream(customer.getRole().split(","))
                .map(SimpleGrantedAuthority::new)
                .collect(Collectors.toList());

        return customer;
    }

    public CustomerDTO register(CustomerDTO customerDTO) {
        registrationInvoker.register(customerDTO);
        return customerDTO;
    }

}
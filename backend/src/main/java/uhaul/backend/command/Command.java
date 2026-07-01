package uhaul.backend.command;

import uhaul.backend.dto.CustomerDTO;

public interface Command {
    void execute(CustomerDTO customerDTO);

}

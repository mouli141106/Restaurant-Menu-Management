
package com.example.demo.Services;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.example.demo.Modal.Manager;
import com.example.demo.Repository.ManagerRepository;

@Service
public class ManagerService {

    private final ManagerRepository managerRepo;

    public ManagerService(ManagerRepository managerRepo) {
        this.managerRepo = managerRepo;
    }

    
    public List<Manager> getAllManagers() {
        return managerRepo.findAll();
    }

    public Optional<Manager> getManagerById(Long id) {
        return managerRepo.findById(id);
    }


    public Manager addManager(Manager manager) {
        return managerRepo.save(manager);
    }


    public Optional<Manager> updateManager(Long id, Manager newData) {
        return managerRepo.findById(id).map(existing -> {
            existing.setName(newData.getName());
            existing.setCategory(newData.getCategory());
            existing.setPrice(newData.getPrice());

            return managerRepo.save(existing);
        });
    }

    public boolean deleteManager(Long id) {
        if (!managerRepo.existsById(id)) {
            return false;
        }

        managerRepo.deleteById(id);
        return true;
    }
}

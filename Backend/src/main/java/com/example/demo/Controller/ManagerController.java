
package com.example.demo.Controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.Modal.Manager;
import com.example.demo.Services.ManagerService;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/managers")
public class ManagerController {

    private final ManagerService managerService;

    public ManagerController(ManagerService managerService) {
        this.managerService = managerService;
    }

    @GetMapping
    public ResponseEntity<List<Manager>> getAllManagers() {
        return ResponseEntity.ok(managerService.getAllManagers());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Manager> getManagerById(
            @PathVariable Long id) {
        return managerService.getManagerById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }


    @PostMapping
    public ResponseEntity<Manager> addManager(
            @RequestBody Manager manager) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(managerService.addManager(manager));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Manager> updateManager(
            @PathVariable Long id,
            @RequestBody Manager manager) {
        return managerService.updateManager(id, manager)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteManager(
            @PathVariable Long id) {
        if (managerService.deleteManager(id)) {
            return ResponseEntity.ok("Manager deleted successfully");
        }
        return ResponseEntity.notFound().build();
    }
}


package com.example.demo.Repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.demo.Modal.Manager;

public interface ManagerRepository extends JpaRepository<Manager, Long> {

}

package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private HospitalRepository hospitalRepository;

    // Add Department
    @PostMapping
    public ResponseEntity<?> addDepartment(
        @RequestBody Department department) {
        departmentRepository.save(department);
        return ResponseEntity.ok(department);
    }

    // Get All Departments
    @GetMapping
    public ResponseEntity<List<Department>> 
        getAllDepartments() {
        return ResponseEntity.ok(
            departmentRepository.findAll());
    }

    // Get Departments by Hospital ID
    @GetMapping("/hospital/{hospitalId}")
    public ResponseEntity<List<Department>> 
        getByHospital(@PathVariable Long hospitalId) {
        return ResponseEntity.ok(
            departmentRepository
                .findByHospitalId(hospitalId));
    }

    // Delete Department
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDepartment(
        @PathVariable Long id) {
        departmentRepository.deleteById(id);
        return ResponseEntity.ok(
            "Department deleted successfully!");
    }
}
package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

    @Autowired
    private DoctorRepository doctorRepository;

    // Add Doctor
    @PostMapping
    public ResponseEntity<?> addDoctor(
        @RequestBody Doctor doctor) {
        doctorRepository.save(doctor);
        return ResponseEntity.ok(doctor);
    }

    // Get All Doctors
    @GetMapping
    public ResponseEntity<List<Doctor>> getAllDoctors() {
        return ResponseEntity.ok(
            doctorRepository.findAll());
    }

    // Get Doctors by Department ID
    @GetMapping("/department/{departmentId}")
    public ResponseEntity<List<Doctor>> getByDepartment(
        @PathVariable Long departmentId) {
        return ResponseEntity.ok(
            doctorRepository
                .findByDepartmentId(departmentId));
    }

    // Get Doctor by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getDoctorById(
        @PathVariable Long id) {
        return doctorRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Delete Doctor
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteDoctor(
        @PathVariable Long id) {
        doctorRepository.deleteById(id);
        return ResponseEntity.ok(
            "Doctor deleted successfully!");
    }
}

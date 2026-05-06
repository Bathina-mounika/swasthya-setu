package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/hospitals")
@CrossOrigin(origins = "*")
public class HospitalController {

    @Autowired
    private HospitalRepository hospitalRepository;

    // Add Hospital
    @PostMapping
    public ResponseEntity<?> addHospital(
        @RequestBody Hospital hospital) {
        hospitalRepository.save(hospital);
        return ResponseEntity.ok(hospital);
    }

    // Get All Hospitals
    @GetMapping
    public ResponseEntity<List<Hospital>> getAllHospitals() {
        List<Hospital> hospitals = 
            hospitalRepository.findAll();
        return ResponseEntity.ok(hospitals);
    }

    // Get Hospital by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getHospitalById(
        @PathVariable Long id) {
        return hospitalRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Delete Hospital
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteHospital(
        @PathVariable Long id) {
        hospitalRepository.deleteById(id);
        return ResponseEntity.ok(
            "Hospital deleted successfully!");
    }
}
package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "*")
public class PatientController {

    @Autowired
    private PatientRepository patientRepository;

    // Register Patient
    @PostMapping
    public ResponseEntity<?> registerPatient(
        @RequestBody Patient patient) {
        patientRepository.save(patient);
        return ResponseEntity.ok(patient);
    }

    // Get All Patients
    @GetMapping
    public ResponseEntity<List<Patient>> getAllPatients() {
        return ResponseEntity.ok(
            patientRepository.findAll());
    }

    // Get Patients by Operator ID
    @GetMapping("/operator/{operatorId}")
    public ResponseEntity<List<Patient>> getByOperator(
        @PathVariable Long operatorId) {
        return ResponseEntity.ok(
            patientRepository
                .findByOperatorId(operatorId));
    }

    // Get Patient by ID
    @GetMapping("/{id}")
    public ResponseEntity<?> getPatientById(
        @PathVariable Long id) {
        return patientRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }

    // Delete Patient
    @DeleteMapping("/{id}")
    public ResponseEntity<?> deletePatient(
        @PathVariable Long id) {
        patientRepository.deleteById(id);
        return ResponseEntity.ok(
            "Patient deleted successfully!");
    }
}
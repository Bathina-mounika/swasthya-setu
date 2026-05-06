package com.swasthyasetu;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

    @Autowired
    private AppointmentRepository appointmentRepository;

    // Book Appointment
    @PostMapping
    public ResponseEntity<?> bookAppointment(
        @RequestBody Appointment appointment) {

        // Auto generate queue number
        int count = appointmentRepository
            .countByDoctorIdAndAppointmentDate(
                appointment.getDoctor().getId(),
                appointment.getAppointmentDate());

        appointment.setQueueNumber(count + 1);
        appointment.setStatus(
            Appointment.Status.CONFIRMED);

        appointmentRepository.save(appointment);
        return ResponseEntity.ok(appointment);
    }

    // Get All Appointments
    @GetMapping
    public ResponseEntity<List<Appointment>> 
        getAllAppointments() {
        return ResponseEntity.ok(
            appointmentRepository.findAll());
    }

    // Get Appointments by Doctor
    @GetMapping("/doctor/{doctorId}")
    public ResponseEntity<List<Appointment>> 
        getByDoctor(@PathVariable Long doctorId) {
        return ResponseEntity.ok(
            appointmentRepository
                .findByDoctorId(doctorId));
    }

    // Get Appointments by Patient
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> 
        getByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(
            appointmentRepository
                .findByPatientId(patientId));
    }

    // Update Appointment Status
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateStatus(
        @PathVariable Long id,
        @RequestParam String status) {
        return appointmentRepository.findById(id)
            .map(appointment -> {
                appointment.setStatus(
                    Appointment.Status
                        .valueOf(status));
                appointmentRepository
                    .save(appointment);
                return ResponseEntity.ok(appointment);
            })
            .orElse(ResponseEntity
                .notFound().build());
    }

    // Cancel Appointment
    @DeleteMapping("/{id}")
    public ResponseEntity<?> cancelAppointment(
        @PathVariable Long id) {
        return appointmentRepository.findById(id)
            .map(appointment -> {
                appointment.setStatus(
                    Appointment.Status.CANCELLED);
                appointmentRepository
                    .save(appointment);
                return ResponseEntity
                    .ok("Appointment cancelled!");
            })
            .orElse(ResponseEntity
                .notFound().build());
    }
}
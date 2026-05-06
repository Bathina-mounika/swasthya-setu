package com.swasthyasetu;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "patient_id")
    private Patient patient;

    @ManyToOne
    @JoinColumn(name = "doctor_id")
    private Doctor doctor;

    private LocalDate appointmentDate;
    private String timeSlot;
    private int queueNumber;

    @Enumerated(EnumType.STRING)
    private Status status;

    @ManyToOne
    @JoinColumn(name = "booked_by")
    private User bookedBy;

    public enum Status {
        PENDING, CONFIRMED, COMPLETED, CANCELLED
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public Patient getPatient() { return patient; }
    public void setPatient(Patient patient) { 
        this.patient = patient; 
    }

    public Doctor getDoctor() { return doctor; }
    public void setDoctor(Doctor doctor) { 
        this.doctor = doctor; 
    }

    public LocalDate getAppointmentDate() { 
        return appointmentDate; 
    }
    public void setAppointmentDate(
        LocalDate appointmentDate) { 
        this.appointmentDate = appointmentDate; 
    }

    public String getTimeSlot() { return timeSlot; }
    public void setTimeSlot(String timeSlot) { 
        this.timeSlot = timeSlot; 
    }

    public int getQueueNumber() { return queueNumber; }
    public void setQueueNumber(int queueNumber) { 
        this.queueNumber = queueNumber; 
    }

    public Status getStatus() { return status; }
    public void setStatus(Status status) { 
        this.status = status; 
    }

    public User getBookedBy() { return bookedBy; }
    public void setBookedBy(User bookedBy) { 
        this.bookedBy = bookedBy; 
    }
}
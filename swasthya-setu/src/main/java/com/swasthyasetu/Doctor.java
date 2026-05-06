package com.swasthyasetu;

import jakarta.persistence.*;

@Entity
@Table(name = "doctors")
public class Doctor {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String specialization;
    private String availableDays;

    @ManyToOne
    @JoinColumn(name = "department_id")
    private Department department;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { 
        this.name = name; 
    }

    public String getSpecialization() { 
        return specialization; 
    }
    public void setSpecialization(String specialization) { 
        this.specialization = specialization; 
    }

    public String getAvailableDays() { 
        return availableDays; 
    }
    public void setAvailableDays(String availableDays) { 
        this.availableDays = availableDays; 
    }

    public Department getDepartment() { 
        return department; 
    }
    public void setDepartment(Department department) { 
        this.department = department; 
    }
}

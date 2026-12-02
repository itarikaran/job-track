package com.jobtrack.backend.application.entity;

import com.jobtrack.backend.company.entity.Company;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.LocalDate;

@Entity
@Table(name = "applications")
@Getter
@Setter
public class Application {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String jobRole;

    private String status;

    private LocalDate appliedDate;

    private String notes;

    @ManyToOne
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;
}

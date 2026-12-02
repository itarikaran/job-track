package com.jobtrack.backend.company.repository;

import com.jobtrack.backend.company.entity.Company;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CompanyRepository extends JpaRepository<Company, Long> {
}

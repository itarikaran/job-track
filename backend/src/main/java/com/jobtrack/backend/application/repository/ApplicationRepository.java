package com.jobtrack.backend.application.repository;

import com.jobtrack.backend.application.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
}

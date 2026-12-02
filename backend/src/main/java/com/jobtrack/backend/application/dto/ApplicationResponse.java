package com.jobtrack.backend.application.dto;

import java.time.LocalDate;

public record ApplicationResponse(
        Long id,
        Long companyId,
        String companyName,
        String jobRole,
        String status,
        LocalDate appliedDate,
        String notes
) {
}

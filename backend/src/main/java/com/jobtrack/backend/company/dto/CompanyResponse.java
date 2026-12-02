package com.jobtrack.backend.company.dto;

import java.time.LocalDate;

public record CompanyResponse(
        Long id,
        String name,
        String district,
        String address,
        LocalDate lastApplied,
        String notes
) {
}
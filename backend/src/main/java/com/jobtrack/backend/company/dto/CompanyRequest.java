package com.jobtrack.backend.company.dto;

import java.time.LocalDate;

public record CompanyRequest(
        String name,
        String district,
        String address,
        LocalDate lastApplied,
        String notes
) {
}

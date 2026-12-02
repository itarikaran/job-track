
package com.jobtrack.backend.application.dto;

import java.time.LocalDate;

public record ApplicationRequest(
        Long companyId,
        String jobRole,
        String status,
        LocalDate appliedDate,
        String notes
) {
}

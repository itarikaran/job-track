
package com.jobtrack.backend.application.service;

import com.jobtrack.backend.application.dto.ApplicationRequest;
import com.jobtrack.backend.application.dto.ApplicationResponse;
import com.jobtrack.backend.application.entity.Application;
import com.jobtrack.backend.application.repository.ApplicationRepository;
import com.jobtrack.backend.company.entity.Company;
import com.jobtrack.backend.company.repository.CompanyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final CompanyRepository companyRepository;

    public ApplicationService(
            ApplicationRepository applicationRepository,
            CompanyRepository companyRepository) {

        this.applicationRepository = applicationRepository;
        this.companyRepository = companyRepository;
    }

    // Create application
    public ApplicationResponse createApplication(ApplicationRequest request) {

        Company company = companyRepository.findById(request.companyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        Application application = new Application();

        application.setCompany(company);
        application.setJobRole(request.jobRole());
        application.setStatus(request.status());
        application.setAppliedDate(request.appliedDate());
        application.setNotes(request.notes());

        Application savedApplication = applicationRepository.save(application);

        return mapToResponse(savedApplication);
    }

    // Get all applications
    public List<ApplicationResponse> getAllApplications() {

        return applicationRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get application by ID
    public ApplicationResponse getApplicationById(Long id) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        return mapToResponse(application);
    }

    // Update application
    public ApplicationResponse updateApplication(
            Long id,
            ApplicationRequest request) {

        Application application = applicationRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Application not found"));

        Company company = companyRepository.findById(request.companyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));

        application.setCompany(company);
        application.setJobRole(request.jobRole());
        application.setStatus(request.status());
        application.setAppliedDate(request.appliedDate());
        application.setNotes(request.notes());

        Application updatedApplication = applicationRepository.save(application);

        return mapToResponse(updatedApplication);
    }

    // Delete application
    public void deleteApplication(Long id) {

        applicationRepository.deleteById(id);
    }

    // Convert Entity to Response DTO
    private ApplicationResponse mapToResponse(Application application) {

        return new ApplicationResponse(
                application.getId(),
                application.getCompany().getId(),
                application.getCompany().getName(),
                application.getJobRole(),
                application.getStatus(),
                application.getAppliedDate(),
                application.getNotes()
        );
    }
}

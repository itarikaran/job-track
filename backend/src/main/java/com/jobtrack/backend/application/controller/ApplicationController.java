package com.jobtrack.backend.application.controller;

import com.jobtrack.backend.application.dto.ApplicationRequest;
import com.jobtrack.backend.application.dto.ApplicationResponse;
import com.jobtrack.backend.application.service.ApplicationService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "http://localhost:5173")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    // Create application
    @PostMapping
    public ApplicationResponse createApplication(
            @RequestBody ApplicationRequest request) {

        return applicationService.createApplication(request);
    }

    // Get all applications
    @GetMapping
    public List<ApplicationResponse> getAllApplications() {

        return applicationService.getAllApplications();
    }

    // Get application by ID
    @GetMapping("/{id}")
    public ApplicationResponse getApplicationById(@PathVariable Long id) {

        return applicationService.getApplicationById(id);
    }

    // Update application
    @PutMapping("/{id}")
    public ApplicationResponse updateApplication(
            @PathVariable Long id,
            @RequestBody ApplicationRequest request) {

        return applicationService.updateApplication(id, request);
    }

    // Delete application
    @DeleteMapping("/{id}")
    public String deleteApplication(@PathVariable Long id) {

        applicationService.deleteApplication(id);

        return "Application deleted successfully";
    }
}

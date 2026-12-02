package com.jobtrack.backend.company.controller;

import com.jobtrack.backend.company.dto.CompanyRequest;
import com.jobtrack.backend.company.dto.CompanyResponse;
import com.jobtrack.backend.company.service.CompanyService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "http://localhost:5173")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    // Create company
    @PostMapping
    public CompanyResponse createCompany(@RequestBody CompanyRequest request) {
        return companyService.createCompany(request);
    }

    // Get all companies
    @GetMapping
    public List<CompanyResponse> getAllCompanies() {
        return companyService.getAllCompanies();
    }

    // Get company by ID
    @GetMapping("/{id}")
    public CompanyResponse getCompanyById(@PathVariable Long id) {
        return companyService.getCompanyById(id);
    }

    // Update company
    @PutMapping("/{id}")
    public CompanyResponse updateCompany(
            @PathVariable Long id,
            @RequestBody CompanyRequest request) {
        return companyService.updateCompany(id, request);
    }

    // Delete company
    @DeleteMapping("/{id}")
    public String deleteCompany(@PathVariable Long id) {
        companyService.deleteCompany(id);
        return "Company deleted successfully";
    }
}

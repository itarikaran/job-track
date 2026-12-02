package com.jobtrack.backend.company.service;

import com.jobtrack.backend.company.dto.CompanyRequest;
import com.jobtrack.backend.company.dto.CompanyResponse;
import com.jobtrack.backend.company.entity.Company;
import com.jobtrack.backend.company.repository.CompanyRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CompanyService {

    private final CompanyRepository companyRepository;

    public CompanyService(CompanyRepository companyRepository) {
        this.companyRepository = companyRepository;
    }

    // Create company
    public CompanyResponse createCompany(CompanyRequest request) {

        Company company = new Company();

        company.setName(request.name());
        company.setDistrict(request.district());
        company.setAddress(request.address());
        company.setLastApplied(request.lastApplied());
        company.setNotes(request.notes());

        Company savedCompany = companyRepository.save(company);

        return mapToResponse(savedCompany);
    }

    // Get all companies
    public List<CompanyResponse> getAllCompanies() {

        return companyRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    // Get company by ID
    public CompanyResponse getCompanyById(Long id) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        return mapToResponse(company);
    }

    // Update company
    public CompanyResponse updateCompany(Long id, CompanyRequest request) {

        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));

        company.setName(request.name());
        company.setDistrict(request.district());
        company.setAddress(request.address());
        company.setLastApplied(request.lastApplied());
        company.setNotes(request.notes());

        Company updatedCompany = companyRepository.save(company);

        return mapToResponse(updatedCompany);
    }

    // Delete company
    public void deleteCompany(Long id) {

        companyRepository.deleteById(id);
    }

    // Convert Entity to Response DTO
    private CompanyResponse mapToResponse(Company company) {

        return new CompanyResponse(
                company.getId(),
                company.getName(),
                company.getDistrict(),
                company.getAddress(),
                company.getLastApplied(),
                company.getNotes()
        );
    }
}

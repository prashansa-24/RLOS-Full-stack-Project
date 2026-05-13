package com.CustomerPortalBanking.Backend.service;

import org.springframework.stereotype.Service;

import com.CustomerPortalBanking.Backend.entity.EmploymentDetails;
import com.CustomerPortalBanking.Backend.repository.EmploymentDetRepository;

@Service
public class EmploymentService {

    private final EmploymentDetRepository employmentDetRepository;

    public EmploymentService(EmploymentDetRepository employmentDetRepository) {
        this.employmentDetRepository = employmentDetRepository;
    }

    public EmploymentDetails postEmploymentDetails(EmploymentDetails employmentDetails) {
        
        return employmentDetRepository.save(employmentDetails);
    }
    
}

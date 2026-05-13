package com.CustomerPortalBanking.Backend.service;

import org.springframework.stereotype.Service;
import com.CustomerPortalBanking.Backend.entity.LoanRequirements;
import com.CustomerPortalBanking.Backend.repository.LoanRepository;

@Service
public class LoanService {

    private final LoanRepository loanRepository;

    public LoanService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    public LoanRequirements postLoanDetails(LoanRequirements loanRequirements) {
        return loanRepository.save(loanRequirements);
    }

}

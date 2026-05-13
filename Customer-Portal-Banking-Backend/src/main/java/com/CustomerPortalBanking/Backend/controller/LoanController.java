package com.CustomerPortalBanking.Backend.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.CustomerPortalBanking.Backend.entity.LoanRequirements;
import com.CustomerPortalBanking.Backend.entity.ResponseData;
import com.CustomerPortalBanking.Backend.service.LoanService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("api/dashboard")
public class LoanController {

    private final LoanService loanService;
    
    public LoanController(LoanService loanService) {
        this.loanService = loanService;

    }
    @PostMapping("/LoanDetails")
    public ResponseData<?> postLoanDetails(@RequestBody LoanRequirements loanRequirements) {
        return new ResponseData<>(200, "Successfully Added the data to DB", loanService.postLoanDetails(loanRequirements)) ;
    }
    
    
}

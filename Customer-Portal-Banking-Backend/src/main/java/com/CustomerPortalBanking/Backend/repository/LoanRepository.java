package com.CustomerPortalBanking.Backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.CustomerPortalBanking.Backend.entity.LoanRequirements;

public interface LoanRepository extends JpaRepository<LoanRequirements,String> {

}

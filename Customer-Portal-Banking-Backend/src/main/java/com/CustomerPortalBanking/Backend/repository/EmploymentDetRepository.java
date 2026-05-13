package com.CustomerPortalBanking.Backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.CustomerPortalBanking.Backend.entity.EmploymentDetails;

public interface EmploymentDetRepository extends JpaRepository<EmploymentDetails, String> {

}

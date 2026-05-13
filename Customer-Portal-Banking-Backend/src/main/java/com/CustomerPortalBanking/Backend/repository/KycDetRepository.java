package com.CustomerPortalBanking.Backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.CustomerPortalBanking.Backend.entity.KycDetails;

public interface KycDetRepository extends JpaRepository<KycDetails, String> {

}

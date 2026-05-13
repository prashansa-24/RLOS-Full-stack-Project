package com.CustomerPortalBanking.Backend.service;

import org.springframework.stereotype.Service;

import com.CustomerPortalBanking.Backend.entity.KycDetails;
import com.CustomerPortalBanking.Backend.repository.KycDetRepository;

@Service
public class KycService {

    private final KycDetRepository kycDetRepository;

    public KycService(KycDetRepository kycDetRepository) {
        this.kycDetRepository = kycDetRepository;
    }

    public KycDetails postKycDetails(KycDetails kycDetails) {
        return kycDetRepository.save(kycDetails);
    }
    
}

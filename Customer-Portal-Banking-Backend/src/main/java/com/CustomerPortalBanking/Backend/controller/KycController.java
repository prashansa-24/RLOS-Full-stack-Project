package com.CustomerPortalBanking.Backend.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.CustomerPortalBanking.Backend.entity.KycDetails;
import com.CustomerPortalBanking.Backend.entity.ResponseData;
import com.CustomerPortalBanking.Backend.service.KycService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;


@RestController
@RequestMapping("api/dashboard")
public class KycController {

    private final KycService kycService;

    public KycController(KycService kycService) {
        this.kycService = kycService;
    }

    @PostMapping("/KycDetails")
    public ResponseData<?> postKycDetails(@RequestBody KycDetails kycDetails) {
        return new ResponseData<>(200, "Successfully Added the data to DB", kycService.postKycDetails(kycDetails)) ;
    }
    
    
}

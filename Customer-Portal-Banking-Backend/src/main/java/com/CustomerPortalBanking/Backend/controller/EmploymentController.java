package com.CustomerPortalBanking.Backend.controller;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.CustomerPortalBanking.Backend.entity.EmploymentDetails;
import com.CustomerPortalBanking.Backend.entity.ResponseData;
import com.CustomerPortalBanking.Backend.service.EmploymentService;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;


@RestController
@RequestMapping("api/dashboard")
public class EmploymentController {

    private final EmploymentService employmentService;

    public EmploymentController(EmploymentService employmentService) {
        this.employmentService = employmentService;
    }

    @PostMapping("/employment")
    public ResponseData<?> postEmploymentDetails(@RequestBody EmploymentDetails employmentDetails) {

        return new ResponseData<>(200, "Sucessfully Added the data to DB",
                employmentService.postEmploymentDetails(employmentDetails));
    }

    @GetMapping("/test")
    public String getTest() {
        return new String("test");
    }

}

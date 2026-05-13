package com.CustomerPortalBanking.Backend.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Id;
import javax.persistence.Table;

@Entity
@Table(name = "employment_details_psw")
public class EmploymentDetails {

   

    @Column(name = "employment_type")
    private String employmentType;

    @Column(name = "company_name")
    private String companyName;

    @Column(name = "designation")
    private String designation;

    @Column(name = "years_of_experience")
    private Integer experience;

     @Column(name = "salary")
    private Double salary;

    @Column(name = "existing_emi")
    private Double existingEmi;

    @Id
    @Column(name = "bank_account_number")
    private String bankAccount;

    @Column(name = "ifsc_code")
    private String ifsc;

    public String getEmploymentType() {
        return employmentType;
    }

    public void setEmploymentType(String employmentType) {
        this.employmentType = employmentType;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public Integer getExperience() {
        return experience;
    }

    public void setExperience(Integer experience) {
        this.experience = experience;
    }

    public Double getSalary() {
        return salary;
    }

    public void setSalary(Double salary) {
        this.salary = salary;
    }

    public Double getExistingEmi() {
        return existingEmi;
    }

    public void setExistingEmi(Double existingEmi) {
        this.existingEmi = existingEmi;
    }

    public String getBankAccount() {
        return bankAccount;
    }

    public void setBankAccount(String bankAccount) {
        this.bankAccount = bankAccount;
    }

    public String getIfsc() {
        return ifsc;
    }

    public void setIfsc(String ifsc) {
        this.ifsc = ifsc;
    }

    



}

package com.CustomerPortalBanking.Backend.entity;

import javax.persistence.Column;
import javax.persistence.Entity;
import javax.persistence.Table;
import javax.persistence.Id;


@Entity
@Table(name = "Loan_Requirements_psw")
public class LoanRequirements {

   

    @Id
    @Column(name = "Loan_Type")
    private String loanType;

    @Column(name = "Loan_Amount")  
    private String loanAmount;

    @Column(name = "Tenure")
    private String tenure;

    @Column(name = "purpose_of_loan")
    private String purpose ;



    public String getLoanType() {
        return loanType;
    }

    public void setLoanType(String loanType) {
        this.loanType = loanType;
    }

    public String getLoanAmount() {
        return loanAmount;
    }

    public void setLoanAmount(String loanAmount) {
        this.loanAmount = loanAmount;
    }

    public String getTenure() {
        return tenure;
    }

    public void setTenure(String tenure) {
        this.tenure = tenure;
    }

    public String getPurpose() {
        return purpose;
    }

    public void setPurpose(String purpose) {
        this.purpose = purpose;
    }

    
}

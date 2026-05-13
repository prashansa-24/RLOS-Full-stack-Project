const API_BASE_URL = "http://localhost:8080/api/dashboard";

export async function saveKycDetails(formData) {
  try {
    const response = await fetch(`${API_BASE_URL}/KycDetails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    console.log("KYC Details saved:", data);
    return { success: response.ok, data };
  } catch (error) {
    console.error("Error saving KYC Details:", error);
    return { success: false, error };
  }
}

export async function saveEmploymentDetails(employmentData) {
  try {
    const response = await fetch(`${API_BASE_URL}/employment`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employmentData),
    });
    const data = await response.json();
    console.log("Employment Details saved:", data);
    return { success: response.ok, data };
  } catch (error) {
    console.error("Error saving Employment Details:", error);
    return { success: false, error };
  }
}

export async function saveLoanDetails(loanData) {
  try {
    const response = await fetch(`${API_BASE_URL}/LoanDetails`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(loanData),
    });
    const data = await response.json();
    console.log("Loan Details saved:", data);
    return { success: response.ok, data };
  } catch (error) {
    console.error("Error saving Loan Details:", error);
    return { success: false, error };
  }
}

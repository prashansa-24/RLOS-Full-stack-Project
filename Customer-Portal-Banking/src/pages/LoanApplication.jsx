import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Field } from "@/components/Field";
import { generateRefNo } from "@/utils/helpers";
import { 
  saveKycDetails, 
  saveEmploymentDetails, 
  saveLoanDetails 
} from "@/services/api";

const steps = [
  "Personal & KYC Details",
  "Employment & Financial Details",
  "Loan Details",
];

export function LoanApplicationPage() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    fullName: "",
    fatherName: "",
    dob: "",
    gender: "",
    pan: "",
    aadhaar: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pinCode: "",
    employmentType: "",
    companyName: "",
    designation: "",
    experience: "",
    salary: "",
    existingEmi: "",
    bankAccount: "",
    ifsc: "",
    loanType: "",
    loanAmount: "",
    tenure: "",
    purpose: "",
    mobileNumber: "",
    agreedTerms: false,
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const [refNo, setRefNo] = useState("");

  const handle = (k, v) => {
    setForm({ ...form, [k]: v });
    setErrors({ ...errors, [k]: "" });
  };

  const validateStep = () => {
    const e = {};
    if (step === 0) {
      if (!form.fullName.trim()) e.fullName = "Full Name is required";
      if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(form.pan))
        e.pan = "Enter valid PAN (e.g. ABCDE1234F)";
      if (!/^\d{12}$/.test(form.aadhaar))
        e.aadhaar = "Enter valid 12-digit Aadhaar";
      if (!/^\d{10}$/.test(form.mobileNumber))
        e.mobileNumber = "Enter valid 10-digit mobile";
      if (!form.dob) e.dob = "Date of Birth is required";
      if (!form.gender) e.gender = "Gender is required";
    }
     else if (step === 1) {
      if (!form.employmentType) e.employmentType = "Select employment type";
      if (!form.salary || Number(form.salary) <= 0)
        e.salary = "Enter valid salary";

    } 
    else if (step === 2) {
      if (!form.loanType) e.loanType = "Select loan type";
      if (!form.loanAmount || Number(form.loanAmount) <= 0)
        e.loanAmount = "Enter valid loan amount";
      if (!form.tenure || Number(form.tenure) <= 0)
        e.tenure = "Enter valid tenure";
      if (!form.agreedTerms)
        e.agreedTerms = "You must agree to terms & conditions";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = async () => {
    if (validateStep()) {
      if (step === 0) {
        await saveKycDetails(form);
      } else if (step === 1) {
        const employmentData = {
          employmentType: form.employmentType,
          companyName: form.companyName,
          designation: form.designation,
          experience: Number(form.experience) || 0,
          salary: Number(form.salary) || 0,
          existingEmi: Number(form.existingEmi) || 0,
          bankAccount: form.bankAccount,
          ifsc: form.ifsc,
        };
        await saveEmploymentDetails(employmentData);
      } else if (step === 2) {
        const loanData = {
          loanType: form.loanType,
          loanAmount: Number(form.loanAmount) || 0,
          tenure: Number(form.tenure) || 0,
          purpose: form.purpose,
        };
        await saveLoanDetails(loanData);
      }
      setStep((s) => s + 1);
    }
  };

  const prev = () => setStep((s) => s - 1);

  const submit = (e) => {
    e.preventDefault();
    if (validateStep()) {
      setRefNo(generateRefNo());
      setSubmitted(true);
    }
  };

  return (
    <>
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-[#0a1f44]">
          Online Loan Application
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Fill in the details below to apply for a loan. All fields marked{" "}
          <span className="text-red-500">*</span> are mandatory.
        </p>
      </div>

      {!submitted ? (
        <>
          {/* Step Indicator */}
          <div className="flex items-center justify-center mb-8 gap-0">
            {steps.map((s, i) => (
              <React.Fragment key={i}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all ${
                      i < step
                        ? "bg-[#138808] border-[#138808] text-white"
                        : i === step
                          ? "bg-[#1a3c6e] border-[#1a3c6e] text-white shadow-lg"
                          : "bg-white border-slate-300 text-slate-400"
                    }`}
                  >
                    {i < step ? "✓" : i + 1}
                  </div>
                  <span
                    className={`text-xs mt-2 font-medium max-w-[120px] text-center ${
                      i <= step ? "text-[#1a3c6e]" : "text-slate-400"
                    }`}
                  >
                    {s}
                  </span>
                </div>
                {i < steps.length - 1 && (
                  <div
                    className={`w-24 h-0.5 mb-6 mx-2 ${
                      i < step ? "bg-[#138808]" : "bg-slate-300"
                    }`}
                  />
                )}
              </React.Fragment>
            ))}
          </div>

          <Card className="rounded-xl shadow-xl border-t-4 border-t-[#1a3c6e] bg-white">
            <CardContent className="p-8">
              <form onSubmit={submit}>
                <AnimatePresence mode="wait">
                  {/* Step 0: Personal & KYC */}
                  {step === 0 && (
                    <motion.div
                      key="step0"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      className="space-y-6"
                    >
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-4">
                        <div className="w-1 h-6 bg-[#FF9933] rounded" />
                        <h3 className="text-lg font-bold text-[#0a1f44]">
                          Personal & KYC Details
                        </h3>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field errors={errors} label="Full Name (as per PAN)" name="fullName" required>
                          <Input value={form.fullName} onChange={(e) => handle("fullName", e.target.value)} placeholder="Enter full name" />
                        </Field>
                        <Field errors={errors} label="Father's / Spouse Name" name="fatherName">
                          <Input value={form.fatherName} onChange={(e) => handle("fatherName", e.target.value)} placeholder="Enter name" />
                        </Field>
                        <Field errors={errors} label="Date of Birth" name="dob" required>
                          <Input type="date" value={form.dob} onChange={(e) => handle("dob", e.target.value)} />
                        </Field>
                        <Field errors={errors} label="Gender" name="gender" required>
                          <Select onValueChange={(v) => handle("gender", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Gender" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Male">Male</SelectItem>
                              <SelectItem value="Female">Female</SelectItem>
                              <SelectItem value="Other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field errors={errors} label="PAN Number" name="pan" required>
                          <Input value={form.pan} onChange={(e) => handle("pan", e.target.value.toUpperCase())} placeholder="ABCDE1234F" maxLength={10} />
                        </Field>
                        <Field errors={errors} label="Aadhaar Number" name="aadhaar" required>
                          <Input value={form.aadhaar} onChange={(e) => handle("aadhaar", e.target.value.replace(/\D/g, ""))} placeholder="1234 5678 9012" maxLength={12} />
                        </Field>
                        <Field errors={errors} label="Mobile Number" name="mobileNumber" required>
                          <div className="flex">
                            <span className="inline-flex items-center px-3 bg-slate-100 border border-r-0 border-slate-200 rounded-l-md text-sm text-slate-500">+91</span>
                            <Input className="rounded-l-none" value={form.mobileNumber} onChange={(e) => handle("mobileNumber", e.target.value.replace(/\D/g, ""))} placeholder="9876543210" maxLength={10} />
                          </div>
                        </Field>
                        <Field errors={errors} label="Email Address" name="email">
                          <Input type="email" value={form.email} onChange={(e) => handle("email", e.target.value)} placeholder="example@email.com" />
                        </Field>
                      </div>
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-2 mt-6">
                        <div className="w-1 h-6 bg-[#FF9933] rounded" />
                        <h3 className="text-lg font-bold text-[#0a1f44]">Residential Address</h3>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field errors={errors} label="Address" name="address" colSpan>
                          <Input value={form.address} onChange={(e) => handle("address", e.target.value)} placeholder="House No., Street, Locality" />
                        </Field>
                        <Field errors={errors} label="City" name="city">
                          <Input value={form.city} onChange={(e) => handle("city", e.target.value)} placeholder="City" />
                        </Field>
                        <Field errors={errors} label="State" name="state">
                          <Select onValueChange={(v) => handle("state", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select State" />
                            </SelectTrigger>
                            <SelectContent>
                              {["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"].map((st) => (
                                <SelectItem key={st} value={st}>{st}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field errors={errors} label="PIN Code" name="pinCode">
                          <Input value={form.pinCode} onChange={(e) => handle("pinCode", e.target.value.replace(/\D/g, ""))} placeholder="110001" maxLength={6} />
                        </Field>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 1: Employment & Financial */}
                  {step === 1 && (
                    <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-4">
                        <div className="w-1 h-6 bg-[#FF9933] rounded" />
                        <h3 className="text-lg font-bold text-[#0a1f44]">Employment Details</h3>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field errors={errors} label="Employment Type" name="employmentType" required>
                          <Select onValueChange={(v) => handle("employmentType", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Salaried">Salaried</SelectItem>
                              <SelectItem value="Self Employed Professional">Self Employed Professional</SelectItem>
                              <SelectItem value="Self Employed Business">Self Employed Business</SelectItem>
                              <SelectItem value="Government">Government Employee</SelectItem>
                              <SelectItem value="Retired">Retired / Pensioner</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field errors={errors} label="Company / Business Name" name="companyName">
                          <Input value={form.companyName} onChange={(e) => handle("companyName", e.target.value)} placeholder="Organisation name" />
                        </Field>
                        <Field errors={errors} label="Designation" name="designation">
                          <Input value={form.designation} onChange={(e) => handle("designation", e.target.value)} placeholder="Your designation" />
                        </Field>
                        <Field errors={errors} label="Total Experience (Years)" name="experience">
                          <Input type="number" value={form.experience} onChange={(e) => handle("experience", e.target.value)} placeholder="e.g. 5" />
                        </Field>
                      </div>

                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-2 mt-6">
                        <div className="w-1 h-6 bg-[#FF9933] rounded" />
                        <h3 className="text-lg font-bold text-[#0a1f44]">Financial Details</h3>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field errors={errors} label="Monthly Net Salary / Income (₹)" name="salary" required>
                          <Input type="number" value={form.salary} onChange={(e) => handle("salary", e.target.value)} placeholder="e.g. 50000" />
                        </Field>
                        <Field errors={errors} label="Existing Monthly EMI (₹)" name="existingEmi">
                          <Input type="number" value={form.existingEmi} onChange={(e) => handle("existingEmi", e.target.value)} placeholder="0" />
                        </Field>
                        <Field errors={errors} label="Bank Account Number" name="bankAccount">
                          <Input value={form.bankAccount} onChange={(e) => handle("bankAccount", e.target.value.replace(/\D/g, ""))} placeholder="Account number" />
                        </Field>
                        <Field errors={errors} label="IFSC Code" name="ifsc">
                          <Input value={form.ifsc} onChange={(e) => handle("ifsc", e.target.value.toUpperCase())} placeholder="e.g. SBIN0001234" maxLength={11} />
                        </Field>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Loan Details */}
                  {step === 2 && (
                    <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3 mb-4">
                        <div className="w-1 h-6 bg-[#FF9933] rounded" />
                        <h3 className="text-lg font-bold text-[#0a1f44]">Loan Requirement</h3>
                      </div>
                      <div className="grid md:grid-cols-3 gap-4">
                        <Field errors={errors} label="Loan Type" name="loanType" required>
                          <Select onValueChange={(v) => handle("loanType", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Loan Type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Personal Loan">Personal Loan</SelectItem>
                              <SelectItem value="Home Loan">Home Loan</SelectItem>
                              <SelectItem value="Car Loan">Car / Vehicle Loan</SelectItem>
                              <SelectItem value="Education Loan">Education Loan</SelectItem>
                              <SelectItem value="Gold Loan">Gold Loan</SelectItem>
                              <SelectItem value="Business Loan">Business Loan</SelectItem>
                              <SelectItem value="Loan Against Property">Loan Against Property</SelectItem>
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field errors={errors} label="Loan Amount Required (₹)" name="loanAmount" required>
                          <Input type="number" value={form.loanAmount} onChange={(e) => handle("loanAmount", e.target.value)} placeholder="e.g. 500000" />
                        </Field>
                        <Field errors={errors} label="Tenure (Months)" name="tenure" required>
                          <Select onValueChange={(v) => handle("tenure", v)}>
                            <SelectTrigger>
                              <SelectValue placeholder="Select Tenure" />
                            </SelectTrigger>
                            <SelectContent>
                              {[12, 24, 36, 48, 60, 72, 84, 120, 180, 240, 360].map((t) => (
                                <SelectItem key={t} value={String(t)}>{t} Months ({(t / 12).toFixed(t % 12 ? 1 : 0)} Years)</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </Field>
                        <Field errors={errors} label="Purpose of Loan" name="purpose" colSpan>
                          <Input value={form.purpose} onChange={(e) => handle("purpose", e.target.value)} placeholder="Briefly describe the purpose" />
                        </Field>
                      </div>

                      {/* EMI Calculator */}
                      {form.loanAmount && form.tenure && (
                        <div className="bg-[#f0f6ff] border border-[#b3d1f5] rounded-lg p-4 mt-4">
                          <h4 className="text-sm font-bold text-[#1a3c6e] mb-2">Indicative EMI Estimate</h4>
                          <div className="flex gap-8 text-sm">
                            <div><span className="text-slate-500">Loan Amount:</span> <span className="font-semibold">₹{Number(form.loanAmount).toLocaleString("en-IN")}</span></div>
                            <div><span className="text-slate-500">Tenure:</span> <span className="font-semibold">{form.tenure} Months</span></div>
                            <div><span className="text-slate-500">Est. EMI @8.5% p.a.:</span> <span className="font-bold text-[#1a3c6e]">₹{Math.round((((Number(form.loanAmount) * 0.085) / 12) * Math.pow(1 + 0.085 / 12, Number(form.tenure))) / (Math.pow(1 + 0.085 / 12, Number(form.tenure)) - 1)).toLocaleString("en-IN")}</span></div>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">*Indicative only. Actual rate subject to CIBIL score & eligibility.</p>
                        </div>
                      )}

                      {/* Terms & Conditions */}
                      <div className="mt-6 bg-slate-50 border border-slate-200 rounded-lg p-4">
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input type="checkbox" checked={form.agreedTerms} onChange={(e) => handle("agreedTerms", e.target.checked)} className="mt-1 w-4 h-4 accent-[#1a3c6e]" />
                          <span className="text-xs text-slate-600 leading-relaxed">
                            I hereby declare that the information provided is true and correct. I authorize the bank to verify my KYC documents, check my CIBIL / Credit Score, and process this application as per RBI guidelines. I have read and agree to the<span className="text-[#1a3c6e] font-medium cursor-pointer"> Terms & Conditions</span> and<span className="text-[#1a3c6e] font-medium cursor-pointer"> Privacy Policy</span>.
                          </span>
                        </label>
                        {errors.agreedTerms && <p className="text-red-500 text-xs mt-2">{errors.agreedTerms}</p>}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation Buttons */}
                <div className="flex justify-between mt-8 pt-6 border-t border-slate-200">
                  {step > 0 ? (
                    <Button type="button" variant="outline" onClick={prev} className="border-[#1a3c6e] text-[#1a3c6e] hover:bg-[#f0f6ff]">
                      ← Previous
                    </Button>
                  ) : (
                    <div />
                  )}
                  {step < 2 ? (
                    <Button type="button" onClick={next} className="bg-[#1a3c6e] hover:bg-[#0a1f44] text-white px-8">
                      Save & Continue →
                    </Button>
                  ) : (
                    <Button type="submit" onClick={next} className="bg-[#138808] hover:bg-[#0e6b06] text-white px-8 font-semibold">
                      Submit Application
                    </Button>
                  )}
                </div>
              </form>
            </CardContent>
          </Card>
        </>
      ) : (
        /* Success State */
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
          <Card className="rounded-xl shadow-xl border-t-4 border-t-[#138808] bg-white">
            <CardContent className="p-8 text-center">
              <div className="w-16 h-16 bg-[#138808] rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-white text-3xl">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-[#0a1f44] mb-2">Application Submitted Successfully</h2>
              <p className="text-slate-500 mb-6">Your loan application has been received and is under review.</p>

              <div className="bg-[#f0f6ff] border border-[#b3d1f5] rounded-lg p-6 max-w-md mx-auto text-left space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Reference No.</span>
                  <span className="font-bold text-[#1a3c6e] font-mono">{refNo}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Applicant</span>
                  <span className="font-medium">{form.fullName}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Loan Type</span>
                  <span className="font-medium">{form.loanType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Loan Amount</span>
                  <span className="font-medium">₹{Number(form.loanAmount).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Tenure</span>
                  <span className="font-medium">{form.tenure} Months</span>
                </div>
                <hr className="border-slate-200" />
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Status</span>
                  <span className="bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded text-xs font-semibold">PENDING VERIFICATION</span>
                </div>
              </div>

              <div className="mt-6 text-xs text-slate-400 space-y-1">
                <p>A confirmation SMS has been sent to your registered mobile number.</p>
                <p>You can track your application using the reference number above.</p>
                <p>For any queries, contact our toll-free helpline: <span className="font-semibold text-[#1a3c6e]">1800-XXX-XXXX</span></p>
              </div>

              <Button
                onClick={() => {
                  setSubmitted(false);
                  setStep(0);
                  setForm({
                    fullName: "",
                    fatherName: "",
                    dob: "",
                    gender: "",
                    pan: "",
                    aadhaar: "",
                    email: "",
                    address: "",
                    city: "",
                    state: "",
                    pinCode: "",
                    employmentType: "",
                    companyName: "",
                    designation: "",
                    experience: "",
                    salary: "",
                    existingEmi: "",
                    bankAccount: "",
                    ifsc: "",
                    loanType: "",
                    loanAmount: "",
                    tenure: "",
                    purpose: "",
                    agreedTerms: false,
                  });
                }}
                className="mt-6 bg-[#1a3c6e] hover:bg-[#0a1f44] text-white"
              >
                Apply for Another Loan
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </>
  );
}

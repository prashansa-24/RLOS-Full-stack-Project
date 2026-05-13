import React from "react";

export function Footer() {
  return (
    <>
      {/* Footer */}
      <footer className="bg-[#0a1f44] text-white mt-auto">
        <div className="max-w-6xl mx-auto px-6 py-6">
          <div className="grid md:grid-cols-3 gap-6 text-xs text-[#93b5e0]">
            <div>
              <h4 className="text-white font-semibold mb-2">Quick Links</h4>
              <p className="leading-6">
                Interest Rates · Eligibility Calculator · EMI Calculator ·
                Grievance Redressal · Ombudsman
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Contact</h4>
              <p>Toll Free: 1800-XXX-XXXX</p>
              <p>Email: loans@nationalbank.co.in</p>
              <p>Mon-Sat: 9:30 AM - 5:30 PM</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Regulatory</h4>
              <p>Regulated by Reserve Bank of India (RBI)</p>
              <p>DICGC insured up to ₹5,00,000</p>
            </div>
          </div>
          <div className="border-t border-[#1a3c6e] mt-4 pt-4 text-center text-xs text-[#6b8cc2]">
            © 2026 National Banking Corporation. All Rights Reserved. | CIN:
            U65110MH1955GOI001234
          </div>
        </div>
      </footer>

      {/* Tricolor Strip */}
      <div className="flex h-1">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>
    </>
  );
}

import React from "react";

export function Navbar({ currentPage, setCurrentPage }) {
  return (
    <>
      {/* Tricolor Strip */}
      <div className="flex h-1.5">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      {/* Header */}
      <header className="bg-gradient-to-r from-[#0a1f44] to-[#1a3c6e] text-white shadow-lg">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow">
              <span className="text-[#1a3c6e] font-bold text-lg">NB</span>
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-wide">
                NATIONAL BANKING CORPORATION
              </h1>
              <p className="text-[#93b5e0] text-xs tracking-wider">
                राष्ट्रीय बैंकिंग निगम | Trusted Since 1955
              </p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm">
            <span
              onClick={() => setCurrentPage("home")}
              className="text-[#93b5e0] hover:text-white cursor-pointer transition"
            >
              Home
            </span>
            <span
              onClick={() => setCurrentPage("loans")}
              className="text-[#93b5e0] hover:text-white cursor-pointer transition"
            >
              Loans
            </span>
            <span
              onClick={() => setCurrentPage("track")}
              className="text-[#93b5e0] hover:text-white cursor-pointer transition"
            >
              Track Application
            </span>
            <span
              onClick={() => setCurrentPage("contact")}
              className="text-[#93b5e0] hover:text-white cursor-pointer transition"
            >
              Contact Us
            </span>
          </div>
        </div>
      </header>

      {/* Sub Header */}
      <div className="bg-[#1a3c6e] border-t border-[#2a5090]">
        <div className="max-w-6xl mx-auto px-6 py-2 flex items-center gap-2 text-xs text-[#93b5e0]">
          <span
            className="cursor-pointer hover:text-white transition"
            onClick={() => setCurrentPage("home")}
          >
            Home
          </span>
          <span>›</span>
          {currentPage === "loans" && (
            <>
              <span>Loans</span>
              <span>›</span>
              <span className="text-white font-medium">Online Loan Application</span>
            </>
          )}
          {currentPage === "track" && <span className="text-white font-medium">Track Application</span>}
          {currentPage === "contact" && <span className="text-white font-medium">Contact Us</span>}
          {currentPage === "home" && <span className="text-white font-medium">Home</span>}
        </div>
      </div>
    </>
  );
}

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HomePage } from "@/pages/Home";
import { LoanApplicationPage } from "@/pages/LoanApplication";
import { TrackApplicationPage } from "@/pages/Track";
import { ContactUsPage } from "@/pages/Contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage setCurrentPage={setCurrentPage} />;
      case "loans":
        return <LoanApplicationPage setCurrentPage={setCurrentPage} />;
      case "track":
        return <TrackApplicationPage setCurrentPage={setCurrentPage} />;
      case "contact":
        return <ContactUsPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#f0f4f8] to-[#e2e8f0] flex flex-col">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
}

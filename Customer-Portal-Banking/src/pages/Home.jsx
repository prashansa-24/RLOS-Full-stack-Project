import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export function HomePage({ setCurrentPage }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <div className="text-center">
        <h2 className="text-4xl font-bold text-[#0a1f44] mb-4">
          Welcome to National Banking Corporation
        </h2>
        <p className="text-lg text-slate-600 mb-8">
          Your trusted partner in financial growth
        </p>
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="p-6">
            <h3 className="text-xl font-bold text-[#1a3c6e] mb-2">Quick Loans</h3>
            <p className="text-slate-600">
              Get instant loan approval within minutes
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-xl font-bold text-[#1a3c6e] mb-2">
              Low Interest Rates
            </h3>
            <p className="text-slate-600">
              Competitive rates starting from 8.5% p.a.
            </p>
          </Card>
          <Card className="p-6">
            <h3 className="text-xl font-bold text-[#1a3c6e] mb-2">24/7 Support</h3>
            <p className="text-slate-600">Round-the-clock customer assistance</p>
          </Card>
        </div>
        <Button
          onClick={() => setCurrentPage("loans")}
          className="mt-12 bg-[#1a3c6e] hover:bg-[#0a1f44] text-white px-8 py-3 text-lg"
        >
          Apply for a Loan Now
        </Button>
      </div>
    </motion.div>
  );
}

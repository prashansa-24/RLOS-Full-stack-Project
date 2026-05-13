import React from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export function TrackApplicationPage() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-xl shadow-xl border-t-4 border-t-[#1a3c6e] bg-white">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-[#0a1f44] mb-6">
            Track Your Application
          </h2>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-[#1a3c6e]">
                Enter Reference Number
              </label>
              <Input
                placeholder="e.g. LOAN20260430XXXX"
                className="mt-2"
              />
            </div>
            <Button className="bg-[#1a3c6e] hover:bg-[#0a1f44] text-white">
              Search
            </Button>
            <div className="mt-8 p-4 bg-slate-50 rounded-lg border border-slate-200">
              <p className="text-slate-600">
                Enter your reference number to track the status of your loan
                application.
              </p>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

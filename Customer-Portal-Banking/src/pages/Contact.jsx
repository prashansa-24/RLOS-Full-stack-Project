import React, { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export function ContactUsPage() {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContactForm({ ...contactForm, [name]: value });
  };

  const handleSubmit = () => {
    console.log("Contact form submitted:", contactForm);
    alert("Thank you for contacting us. We will get back to you soon!");
    setContactForm({ name: "", email: "", message: "" });
  };

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-xl shadow-xl border-t-4 border-t-[#138808] bg-white">
        <div className="p-8">
          <h2 className="text-2xl font-bold text-[#0a1f44] mb-6">Contact Us</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-bold text-[#1a3c6e] mb-2">
                  Customer Support
                </h3>
                <p className="text-slate-600">
                  Toll Free: <span className="font-semibold">1800-XXX-XXXX</span>
                </p>
                <p className="text-slate-600">
                  Email:{" "}
                  <span className="font-semibold">
                    loans@nationalbank.co.in
                  </span>
                </p>
                <p className="text-slate-600">
                  Hours: Mon-Sat, 9:30 AM - 5:30 PM
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1a3c6e] mb-2">
                  Head Office
                </h3>
                <p className="text-slate-600">
                  National Banking Corporation
                  <br />
                  Mumbai, India
                </p>
              </div>
            </div>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-semibold text-[#1a3c6e]">
                  Your Name
                </label>
                <Input
                  placeholder="Enter your name"
                  className="mt-2"
                  name="name"
                  value={contactForm.name}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#1a3c6e]">
                  Email
                </label>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="mt-2"
                  name="email"
                  value={contactForm.email}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="text-sm font-semibold text-[#1a3c6e]">
                  Message
                </label>
                <textarea
                  placeholder="Enter your message"
                  className="mt-2 w-full p-2 border border-slate-200 rounded-md"
                  rows="4"
                  name="message"
                  value={contactForm.message}
                  onChange={handleChange}
                />
              </div>
              <Button
                onClick={handleSubmit}
                className="w-full bg-[#138808] hover:bg-[#0e6b06] text-white"
              >
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

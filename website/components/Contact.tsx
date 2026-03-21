"use client";

import { useState } from "react";
import SectionHeader from "./SectionHeader";

const contactDetails = [
  {
    label: "Email",
    value: "patelmeet6115@email.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E8C97A]">
        <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+91 99045 83634",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E8C97A]">
        <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C9.61 21 3 14.39 3 6a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Khambhat, Anand, Gujarat, India",
    icon: (
      <svg viewBox="0 0 24 24" className="w-4 h-4 fill-[#E8C97A]">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section id="contact" className="px-10 py-20 bg-[#F8F5EF]">
      <SectionHeader eyebrow="Get In Touch" title="Contact" />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Contact info */}
        <div className="space-y-6">
          {contactDetails.map((item) => (
            <div key={item.label} className="flex items-start gap-3.5">
              <div
                className="w-10 h-10 rounded flex items-center justify-center shrink-0"
                style={{ background: "var(--navy)" }}
              >
                {item.icon}
              </div>
              <div>
                <p className="text-[11px] tracking-[1.5px] uppercase text-[#6B7280] font-medium">
                  {item.label}
                </p>
                <p className="text-sm font-medium" style={{ color: "var(--navy)" }}>
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] tracking-[0.8px] uppercase text-[#6B7280] font-medium">
              Your Name
            </label>
            <input
              type="text"
              placeholder="Recruiter / Company Name"
              className="form-input bg-white border border-[#E5E7EB] rounded px-3.5 py-2.5 text-sm text-[#111827] transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] tracking-[0.8px] uppercase text-[#6B7280] font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@company.com"
              className="form-input bg-white border border-[#E5E7EB] rounded px-3.5 py-2.5 text-sm text-[#111827] transition-colors"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] tracking-[0.8px] uppercase text-[#6B7280] font-medium">
              Message
            </label>
            <textarea
              placeholder="Tell me about the opportunity..."
              rows={5}
              className="form-textarea bg-white border border-[#E5E7EB] rounded px-3.5 py-2.5 text-sm text-[#111827] resize-y transition-colors"
            />
          </div>
          <button
            onClick={() => setSubmitted(true)}
            className="self-start px-7 py-3 rounded text-sm font-medium text-white tracking-wide transition-colors"
            style={{
              background: submitted ? "#15803D" : "var(--navy)",
            }}
          >
            {submitted ? "Message Sent!" : "Send Message"}
          </button>
        </div>
      </div>
    </section>
  );
}

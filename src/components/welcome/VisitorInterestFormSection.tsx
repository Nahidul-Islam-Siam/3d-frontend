import React, { useState } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Link } from "react-router-dom";
import FigmaButton from "@/components/common/FigmaButton";
import { useApplyVolunteerMutation } from "@/redux/service/volunteersApi";

interface VisitorInterestFormSectionProps {
  id?: string;
  className?: string;
}

export function VisitorInterestFormSection({
  id = "visitor-interest-form",
  className = "",
}: VisitorInterestFormSectionProps) {
  const [applyVolunteer] = useApplyVolunteerMutation();

  const [interests, setInterests] = useState<string[]>([]);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [organization, setOrganization] = useState("");
  const [message, setMessage] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [preferredContact, setPreferredContact] = useState<string[]>([]);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  // Honeypot: hidden from people, bots tend to fill it in.
  const [website, setWebsite] = useState("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const interestOptions = [
    "Volunteering",
    "Auditioning for Suicide Awareness Showdown",
    "Sponsoring the production or another LAB initiative",
    "Donating to LAB or SAS",
    "Community partnership",
    "Sharing another talent or resource",
  ];

  const toggleInterest = (option: string) => {
    setInterests((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  const toggleContactMethod = (method: string) => {
    setPreferredContact((prev) =>
      prev.includes(method)
        ? prev.filter((m) => m !== method)
        : [...prev, method]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!fullName.trim()) {
      setErrorMsg("Please provide your full name.");
      return;
    }

    if (!email.trim()) {
      setErrorMsg("Please provide your email address.");
      return;
    }

    if (!agreed) {
      setErrorMsg("Please agree to let LAB contact you regarding this inquiry.");
      return;
    }

    // Spam protection: silently accept bot submissions without sending them.
    if (website.trim()) {
      setIsSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      await applyVolunteer({
        full_name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || "N/A",
        interests: interests.length > 0 ? interests : ["General Interest"],
        availability: preferredContact.join(", ") || "Any",
        bio: `Organization: ${organization || "N/A"} | Interests/Questions: ${message || "N/A"}`,
      }).unwrap();

      setIsSubmitted(true);
    } catch {
      setErrorMsg("Sorry, we couldn't send your interest right now. Please try again in a moment.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className={`relative w-full bg-[#FAF4E6] pt-6 sm:pt-10 pb-10 sm:pb-16 select-none overflow-visible ${className}`}
    >
      {/* ─── Full-Width #2B173E Container with Curved Corners and Top Center Arch ─── */}
      <div className="relative w-full bg-[#2B173E] rounded-[36px] sm:rounded-[52px] lg:rounded-[60px] px-6 sm:px-12 lg:px-20 py-12 sm:py-16 lg:py-20 shadow-[0_20px_50px_rgba(27,12,38,0.35)] overflow-visible">
        {/* Exact Figma Top Center Scallop / Arch Tab */}
        <svg
          viewBox="0 0 72 14"
          className="absolute -top-[13px] left-1/2 -translate-x-1/2 w-[68px] sm:w-[76px] h-[14px] pointer-events-none z-10"
          fill="none"
        >
          <path
            d="M 0 14 C 18 14 24 0 36 0 C 48 0 54 14 72 14 Z"
            fill="#2B173E"
          />
        </svg>

        {/* ─── Centered Form Content ─── */}
        <div className="w-full max-w-[1120px] mx-auto">
          {/* ─── Header: Eyebrow, Title & Lead ─── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-center mb-10 sm:mb-14"
          >
            <p className="font-sans text-[15px] sm:text-[18px] leading-[24px] tracking-normal text-[#F5F1E8]/80 font-normal mb-2 sm:mb-3">
              Visitor interest form | Select all that apply
            </p>

            <h2
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                lineHeight: "100%",
              }}
              className="text-3xl sm:text-4xl lg:text-[48px] font-semibold text-[#F5F1E8] tracking-normal mb-3 sm:mb-4"
            >
              Get Involved with LAB
            </h2>

            <p className="font-sans text-[15px] sm:text-[18px] leading-[24px] tracking-normal text-[#F5F1E8]/80 font-normal max-w-[533px] mx-auto">
              Thank you for wanting to be part of our story. Tell us how you
              would like to participate and a LAB team member can follow up.
            </p>
          </motion.div>

          {isSubmitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#241334]/80 border border-purple-400/30 text-white rounded-[16px] p-8 sm:p-12 text-center max-w-xl mx-auto shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-[#970BCC]/20 text-[#970BCC] flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6" />
              </div>
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-2xl font-semibold text-white mb-2"
              >
                Thank You for Reaching Out
              </h3>
              <p className="font-sans text-xs sm:text-[13px] text-stone-300 leading-relaxed mb-6">
                Your inquiry has been received. A member of the LAB team will be
                in touch soon.
              </p>
              {(interests.includes("Donating to LAB or SAS") ||
                interests.includes("Auditioning for Suicide Awareness Showdown")) && (
                <div className="flex flex-wrap justify-center gap-3 mb-6">
                  {interests.includes("Donating to LAB or SAS") && (
                    <FigmaButton to="/donate" variant="primary" size="md">
                      Make a Secure Donation
                    </FigmaButton>
                  )}
                  {interests.includes("Auditioning for Suicide Awareness Showdown") && (
                    <FigmaButton to="/suicide-awareness-showdown" variant="outline" size="md">
                      Audition Details
                    </FigmaButton>
                  )}
                </div>
              )}
              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setInterests([]);
                  setFullName("");
                  setEmail("");
                  setPhone("");
                  setOrganization("");
                  setMessage("");
                  setAgreed(false);
                }}
                className="text-xs font-semibold text-[#970BCC] underline hover:text-[#7E09AB]"
              >
                Submit another inquiry
              </button>
            </motion.div>
          ) : (
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              {/* ─── Left Column: Interests Checkboxes ─── */}
              <div className="lg:col-span-5 flex flex-col">
                <h3 className="font-sans text-[16px] sm:text-[18px] leading-[24px] font-bold text-[#F6F6F6]/80 mb-4">
                  I am interested in (check all that apply):
                </h3>

                <div className="space-y-3.5">
                  {interestOptions.map((option) => {
                    const isChecked = interests.includes(option);
                    return (
                      <label
                        key={option}
                        onClick={() => toggleInterest(option)}
                        className="flex items-start gap-3 cursor-pointer group select-none"
                      >
                        <div
                          className={`w-4 h-4 mt-1 rounded-[3px] border transition-colors flex items-center justify-center shrink-0 ${
                            isChecked
                              ? "bg-[#A009E4] border-[#A009E4] text-white"
                              : "bg-[#241334]/80 border-purple-400/30 group-hover:border-[#A009E4]"
                          }`}
                        >
                          {isChecked && (
                            <Check className="w-3 h-3 text-white" strokeWidth={3} />
                          )}
                        </div>
                        <span className="font-sans text-[14px] sm:text-[16px] leading-[24px] font-normal text-[#F5F1E8] group-hover:text-white transition-colors">
                          {option}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* ─── Right Column: Form Inputs ─── */}
              <div className="lg:col-span-7 flex flex-col space-y-4">
                {/* Row 1: Full Name & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-1.5 block font-normal">
                      Full name
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      className="w-full bg-[#241334]/80 border border-purple-400/20 text-white placeholder-stone-400 rounded-[8px] px-3.5 py-2 sm:py-2.5 text-[14px] sm:text-[16px] focus:border-[#A009E4] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-1.5 block font-normal">
                      Email address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-[#241334]/80 border border-purple-400/20 text-white placeholder-stone-400 rounded-[8px] px-3.5 py-2 sm:py-2.5 text-[14px] sm:text-[16px] focus:border-[#A009E4] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Row 2: Phone & Organization */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-1.5 block font-normal">
                      Phone (optional)
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#241334]/80 border border-purple-400/20 text-white placeholder-stone-400 rounded-[8px] px-3.5 py-2 sm:py-2.5 text-[14px] sm:text-[16px] focus:border-[#A009E4] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-1.5 block font-normal">
                      Organization (if applicable)
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full bg-[#241334]/80 border border-purple-400/20 text-white placeholder-stone-400 rounded-[8px] px-3.5 py-2 sm:py-2.5 text-[14px] sm:text-[16px] focus:border-[#A009E4] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3: Tell us about your interests */}
                <div>
                  <label className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-1.5 block font-normal">
                    Tell us about your interests, skills, or questions
                  </label>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#241334]/80 border border-purple-400/20 text-white placeholder-stone-400 rounded-[8px] px-3.5 py-2.5 text-[14px] sm:text-[16px] focus:border-[#A009E4] focus:outline-none transition-colors resize-y"
                  />
                </div>

                {/* Agreement Checkbox */}
                <label
                  onClick={() => setAgreed(!agreed)}
                  className="flex items-start gap-2.5 cursor-pointer select-none pt-1"
                >
                  <div
                    className={`w-4 h-4 mt-1 rounded-[3px] border transition-colors flex items-center justify-center shrink-0 ${
                      agreed
                        ? "bg-[#A009E4] border-[#A009E4] text-white"
                        : "bg-[#241334]/80 border-purple-400/30 hover:border-[#A009E4]"
                    }`}
                  >
                    {agreed && (
                      <Check className="w-3 h-3 text-white" strokeWidth={3} />
                    )}
                  </div>
                  <span className="font-sans text-[14px] sm:text-[16px] leading-[24px] font-normal text-[#F5F1E8]">
                    I agree that LAB may contact me regarding this inquiry.
                  </span>
                </label>

                {/* Preferred Contact Method */}
                <div className="pt-2">
                  <p className="font-sans text-[14px] sm:text-[16px] leading-[24px] text-[#F5F1E8] mb-2 font-normal">
                    Preferred contact method
                  </p>
                  <div className="flex items-center gap-6">
                    {["Email", "Phone"].map((method) => {
                      const isChecked = preferredContact.includes(method);
                      return (
                        <label
                          key={method}
                          onClick={() => toggleContactMethod(method)}
                          className="flex items-center gap-2 cursor-pointer select-none"
                        >
                          <div
                            className={`w-4 h-4 rounded-[3px] border transition-colors flex items-center justify-center shrink-0 ${
                              isChecked
                                ? "bg-[#A009E4] border-[#A009E4] text-white"
                                : "bg-[#241334]/80 border-purple-400/30 hover:border-[#A009E4]"
                            }`}
                          >
                            {isChecked && (
                              <Check
                                className="w-3 h-3 text-white"
                                strokeWidth={3}
                              />
                            )}
                          </div>
                          <span className="font-sans text-[15px] sm:text-[18px] leading-[24px] font-normal text-[#F5F1E8]">
                            {method}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* Honeypot field (spam protection) — invisible to people and screen readers */}
                <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
                  <label>
                    Website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                    />
                  </label>
                </div>

                {/* Privacy notice */}
                <p className="font-sans text-[12px] sm:text-[13px] leading-[18px] text-[#F5F1E8]/60">
                  Your information is used only to respond to this inquiry and is never sold or shared.
                  Please do not include payment details here — donations are handled on our{" "}
                  <Link to="/donate" className="underline hover:text-[#F5F1E8]">secure donation page</Link>.
                </p>

                {/* Error Alert */}
                {errorMsg && (
                  <p className="font-sans text-xs text-red-400 font-medium">
                    {errorMsg}
                  </p>
                )}

                {/* Submit Button */}
                <div className="pt-3">
                  <FigmaButton
                    type="submit"
                    variant="primary"
                    size="md"
                    onClick={() => {}}
                  >
                    {isSubmitting ? "Sending..." : "Send My Interest"}
                  </FigmaButton>
                </div>
              </div>
            </motion.form>
          )}
        </div>
      </div>
    </section>
  );
}

export default VisitorInterestFormSection;

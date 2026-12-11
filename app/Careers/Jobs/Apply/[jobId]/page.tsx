"use client";
import React, { useState } from "react";
import { ChevronRight, MapPin, Clock, GraduationCap, ArrowRight, CheckCircle2, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

// ─── Types ───────────────────────────────────────────────────────────────────

type JobCategory = "Design" | "Manufacturing" | "Supply Chain" | "IT Solution";

interface Job {
  id: string;
  title: string;
  category: JobCategory;
  location: string;
  type: string;
  experience: string;
  description: string;
  responsibilities: string[];
  requirements: string[];
}

interface WorkRow {
  from: string;
  to: string;
  organisation: string;
  designation: string;
  reasonForLeaving: string;
}

interface FormData {
  date: string;
  fullName: string;
  mobileNumber: string;
  currentAddress: string;
  emailAddress: string;
  howDidYouHear: string;
  edu: { stream: string; school: string; month: string; percent: string; otherStream?: string }[];
  totalExperience: string;
  currentDesignation: string;
  technicalSkill: string;
  softwareSkill: string;
  softwareSkillOther: string;
  areaOfInterest: string;
  currentSalary: string;
  expectedSalary: string;
  workHistory: WorkRow[];
  noticePeriod: string;
  howDidYouHearOther: string;
}

// ─── Job Data ─────────────────────────────────────────────────────────────────

const jobs: Job[] = [
  {
    id: "design-001",
    title: "Senior Product Designer",
    category: "Design",
    location: "Bengaluru, India",
    type: "Full-time",
    experience: "3–6 years",
    description:
      "Join our Design team to shape the visual and interactive identity of products used by thousands. You will work closely with engineering, product, and marketing to craft user experiences that are both beautiful and functional.",
    responsibilities: [
      "Lead end-to-end product design from ideation through delivery.",
      "Create wireframes, prototypes, and high-fidelity mockups.",
      "Conduct user research and usability testing to validate design decisions.",
      "Maintain and evolve our design system for consistency at scale.",
      "Collaborate with front-end developers to ensure pixel-perfect implementation.",
    ],
    requirements: [
      "Bachelor's degree in Design, HCI, or related field.",
      "Proficiency in Figma, Adobe XD, or equivalent tools.",
      "Strong portfolio demonstrating UX/UI expertise.",
      "Excellent visual design sense with typography and colour.",
      "Effective communicator able to present design rationale to stakeholders.",
    ],
  },
  {
    id: "manufacturing-001",
    title: "Manufacturing Engineer",
    category: "Manufacturing",
    location: "Pune, India",
    type: "Full-time",
    experience: "2–5 years",
    description:
      "Be part of a world-class manufacturing team responsible for optimising production processes, maintaining quality standards, and driving continuous improvement initiatives on the factory floor.",
    responsibilities: [
      "Design, improve, and document manufacturing processes and work instructions.",
      "Identify and implement Lean / Six Sigma improvements to reduce waste.",
      "Collaborate with R&D to ensure smooth new-product introductions.",
      "Monitor key production metrics and drive root-cause analysis for defects.",
      "Ensure compliance with safety, regulatory, and quality standards.",
    ],
    requirements: [
      "B.E. / B.Tech in Mechanical, Production, or Industrial Engineering.",
      "Hands-on experience with CNC machining, assembly, or fabrication.",
      "Familiarity with ISO 9001 quality management systems.",
      "Knowledge of AutoCAD or SolidWorks is a plus.",
      "Strong analytical and problem-solving skills.",
    ],
  },
  {
    id: "supplychain-001",
    title: "Supply Chain Analyst",
    category: "Supply Chain",
    location: "Mumbai, India",
    type: "Full-time",
    experience: "1–4 years",
    description:
      "Help us build a resilient, cost-efficient supply chain. You will analyse demand forecasts, manage supplier relationships, and optimise inventory strategies to ensure materials are available when and where they are needed.",
    responsibilities: [
      "Monitor and analyse supply chain KPIs including on-time delivery and inventory turnover.",
      "Coordinate with suppliers to manage lead times and resolve shortages.",
      "Develop demand forecasts using historical data and market intelligence.",
      "Identify opportunities to reduce costs without compromising quality.",
      "Prepare reports and dashboards for senior management.",
    ],
    requirements: [
      "Bachelor's degree in Supply Chain Management, Logistics, or Business.",
      "Proficiency in ERP systems (SAP, Oracle) and advanced Excel.",
      "Understanding of procurement, logistics, and warehousing principles.",
      "Strong data analysis and communication skills.",
      "APICS CPIM or CSCP certification is an advantage.",
    ],
  },
  {
    id: "it-001",
    title: "IT Solutions Architect",
    category: "IT Solution",
    location: "Hyderabad, India",
    type: "Full-time",
    experience: "5–10 years",
    description:
      "Design and oversee the implementation of scalable, secure IT solutions that align with our business objectives. You will act as the bridge between technical teams and business stakeholders to deliver enterprise-grade systems.",
    responsibilities: [
      "Define solution architecture for new and existing enterprise applications.",
      "Evaluate technology options and recommend best-fit solutions.",
      "Lead technical reviews, ensuring adherence to architecture standards.",
      "Collaborate with DevOps to establish CI/CD pipelines and cloud infrastructure.",
      "Mentor junior engineers and foster a culture of technical excellence.",
    ],
    requirements: [
      "B.E. / B.Tech or M.Tech in Computer Science or related field.",
      "Deep expertise in cloud platforms (AWS, Azure, or GCP).",
      "Experience with microservices, APIs, and modern integration patterns.",
      "Strong grasp of security best practices and compliance requirements.",
      "Excellent stakeholder management and documentation skills.",
    ],
  },
];



const categoryMeta: Record<JobCategory, { color: "blue" | "orange"; label: string }> = {
  Design: { color: "orange", label: "Design" },
  Manufacturing: { color: "blue", label: "Manufacturing" },
  "Supply Chain": { color: "orange", label: "Supply Chain" },
  "IT Solution": { color: "blue", label: "IT Solution" },
};

const EDU_ROWS = ["Graduation", "Post Graduation", "Any Other"];

const defaultForm = (interest: string): FormData => ({
  date: new Date().toISOString().split("T")[0],
  fullName: "",
  mobileNumber: "",
  currentAddress: "",
  emailAddress: "",
  howDidYouHear: "",
  edu: EDU_ROWS.map(() => ({
    stream: "",
    school: "",
    month: "",
    percent: "",
    otherStream: "",
  })),
  totalExperience: "",
  currentDesignation: "",
  technicalSkill: "",
  softwareSkill: "",
  softwareSkillOther: "",
  areaOfInterest: interest,
  currentSalary: "",
  expectedSalary: "",
  workHistory: Array.from({ length: 4 }, () => ({
    from: "",
    to: "",
    organisation: "",
    designation: "",
    reasonForLeaving: "",
  })),
  noticePeriod: "",
  howDidYouHearOther: "",
});

const graduationOptions = [
  "B.E",
  "B.Tech",
  "Diploma",
  "BCA",
  "BBA",
  "B.Sc",
  "B.Com",
  "Other",
  "None",
];

const postGraduationOptions = [
  "M.Tech",
  "MCA",
  "MBA",
  "M.Sc",
  "M.Com",
  "Other"
];

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

// ─── Main Component ───────────────────────────────────────────────────────────



const years = Array.from(
  { length: 35 },
  (_, i) => new Date().getFullYear() - i
);



export default function JobsPage() {
  const [activeCategory, setActiveCategory] = useState<JobCategory | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const searchParams = useSearchParams();
  const interest = searchParams.get("interest") || "";

  const [formData, setFormData] = useState<FormData>(defaultForm(interest));
  const [submitted, setSubmitted] = useState(false);

  const filteredJobs = activeCategory ? jobs.filter((j) => j.category === activeCategory) : [];

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");


  const [eduGradError, setEduGradError] = useState(false);
  const [eduAnyOtherError, setEduAnyOtherError] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError("");

    // ── Graduation validation ──
    if (!graduationSelected) {
      setEduGradError(true);
      setEduAnyOtherError(false);
      setSubmitError("Graduation details are compulsory. Please select a stream.");
      document.getElementById("edu-graduation")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    if (graduationIsNone && !hasAnyOther) {
      setEduAnyOtherError(true);
      setEduGradError(false);
      setSubmitError("Since Graduation is 'None', please fill in the Any Other education row.");
      document.getElementById("edu-anyother")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    // Clear edu errors
    setEduGradError(false);
    setEduAnyOtherError(false);

    // ── Only now lock the button and submit ──
    setSubmitting(true);

    try {
      const res = await fetch("/api/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        setSubmitted(true);
        setSelectedJob(null);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setSubmitError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setSubmitError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };


  const updateEdu = (i: number, field: string, val: string) => {
    const edu = [...formData.edu];
    edu[i] = { ...edu[i], [field]: val };
    setFormData((p) => ({ ...p, edu }));
  };

  const updateWork = (i: number, field: string, val: string) => {
    const wh = [...formData.workHistory];
    wh[i] = { ...wh[i], [field]: val };
    setFormData((p) => ({ ...p, workHistory: wh }));
  };

  const graduationStream = formData.edu[0].stream.trim();
  const graduationSchool = formData.edu[0].school.trim();
  const anyOtherStream = formData.edu[2].stream.trim();
  const anyOtherSchool = formData.edu[2].school.trim();

  const graduationSelected = graduationStream !== "";           // user picked something
  const graduationIsNone = graduationStream === "None";         // specifically picked None
  const hasAnyOther = anyOtherStream !== "" || anyOtherSchool !== "";

  // Valid if: graduation is filled AND (not None OR Any Other is also filled)
  const eduValid = graduationSelected && (!graduationIsNone || hasAnyOther);

  const hasTotalExp = formData.totalExperience.trim() !== "";

  // shared input class
  const inp =
    "w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white";

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* ── Application Form ───────────────────────────────── */}

      <div id="apply-form">
        <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
          {/* Form Header */}
          <div className="bg-blue-500 text-white px-8 py-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold">Walk-in Interview Application Form</h2>

            </div>
            <button onClick={() => setSelectedJob(null)} className="text-white/70 hover:text-white transition-colors">
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="bg-white p-8">

            {/* Personal Info */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-5 pb-2 border-b border-gray-100">
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Date</label>
                <input type="date" className={inp} value={formData.date} onChange={(e) => setFormData((p) => ({ ...p, date: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Full Name</label>
                <input type="text" className={inp} placeholder="As per official documents" value={formData.fullName} onChange={(e) => setFormData((p) => ({ ...p, fullName: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Mobile Number</label>
                <input type="tel" className={inp} placeholder="+91 XXXXX XXXXX" value={formData.mobileNumber} onChange={(e) => setFormData((p) => ({ ...p, mobileNumber: e.target.value }))} required />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">E-mail Address</label>
                <input type="email" className={inp} placeholder="you@example.com" value={formData.emailAddress} onChange={(e) => setFormData((p) => ({ ...p, emailAddress: e.target.value }))} required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Current Address</label>
                <input type="text" className={inp} placeholder="Street, City, State, PIN" value={formData.currentAddress} onChange={(e) => setFormData((p) => ({ ...p, currentAddress: e.target.value }))} required />
              </div>
              <div className="md:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  How did you learn about this opening?
                </label>
                {formData.howDidYouHear === "Others" ? (
                  <div className="relative flex items-center">
                    <input
                      className={inp}
                      placeholder="Please specify"
                      value={formData.howDidYouHearOther ?? ""}
                      required
                      onChange={(e) => setFormData((p) => ({ ...p, howDidYouHearOther: e.target.value }))}
                      style={{ paddingRight: "2rem" }}
                    />
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, howDidYouHear: "", howDidYouHearOther: "" }))}
                      className="absolute right-2 text-gray-400 hover:text-gray-600 transition-colors"
                      title="Back to dropdown"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <select
                    className={inp}
                    value={formData.howDidYouHear}
                    onChange={(e) => setFormData((p) => ({ ...p, howDidYouHear: e.target.value }))}
                    required
                  >
                    <option value="">Select source</option>
                    {["Newspaper advertisement", "Company website", "Friend or relative", "Job portal", "Social media", "Others"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Educational Qualifications */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-5 pb-2 border-b border-gray-100 mt-8">
              Educational Qualifications
            </h3>
            <div className="overflow-x-auto mb-4">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {["Class", "Education / Stream", "Name of School / College", "Month & Year of Passing", "%"].map((h) => (
                      <th key={h} className="border border-gray-200 px-3 py-2.5 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {EDU_ROWS.map((label, i) => (
                    <tr
                      key={label}
                      id={label === "Graduation" ? "edu-graduation" : label === "Any Other" ? "edu-anyother" : undefined}
                      className={`even:bg-gray-50/50 ${(eduGradError && label === "Graduation")
                        ? "bg-red-50 outline outline-2 outline-red-400"
                        : (eduAnyOtherError && label === "Any Other")
                          ? "bg-red-50 outline outline-2 outline-red-400"
                          : ""
                        }`}
                    >
                      <td className="border border-gray-200 px-3 py-2 text-xs text-gray-600 font-medium whitespace-nowrap">{label}</td>
                      <td className="border border-gray-200 px-2 py-1.5">
                        {label === "Any Other" ? (
                          <input
                            className={inp}
                            placeholder="e.g. B.Arch, LLB..."
                            value={formData.edu[i].stream}
                            onChange={(e) => {
                              updateEdu(i, "stream", e.target.value);
                              setEduAnyOtherError(false);
                            }}
                            style={{ minWidth: 140 }}
                          />
                        ) : formData.edu[i].stream === "Other" ? (
                          <div className="relative flex items-center" style={{ minWidth: 140 }}>
                            <input
                              className={inp}
                              placeholder="Please specify"
                              required
                              value={formData.edu[i].otherStream ?? ""}
                              onChange={(e) => { updateEdu(i, "stream", e.target.value); setEduGradError(false); }}
                              style={{ paddingRight: "2rem" }}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const edu = [...formData.edu];
                                edu[i] = { ...edu[i], stream: "", otherStream: "" };
                                setFormData((p) => ({ ...p, edu }));
                              }}
                              className="absolute right-2 text-gray-400 hover:text-gray-600 transition-colors"
                              title="Clear and go back to dropdown"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ) : (
                          <select
                            className={inp}
                            value={formData.edu[i].stream}
                            onChange={(e) => {
                              updateEdu(i, "stream", e.target.value);
                              if (label === "Graduation") setEduGradError(false);
                            }}
                            style={{ minWidth: 140 }}
                          >
                            <option value="">Select Stream</option>
                            {label === "Graduation" && graduationOptions.map((o) => <option key={o}>{o}</option>)}
                            {label === "Post Graduation" && postGraduationOptions.map((o) => <option key={o}>{o}</option>)}
                          </select>
                        )}
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5"><input className={inp} placeholder="Institution name" value={formData.edu[i].school} onChange={(e) => updateEdu(i, "school", e.target.value)} /></td>
                      <td className="border border-gray-200 px-2 py-1.5"><input
                        type="month"
                        className={inp}
                        value={formData.edu[i].month}
                        onChange={(e) => updateEdu(i, "month", e.target.value)}
                        style={{ minWidth: 160 }}
                      /></td>
                      <td className="border border-gray-200 px-2 py-1.5"><input className={inp} placeholder="%" value={formData.edu[i].percent} onChange={(e) => updateEdu(i, "percent", e.target.value)}
                        style={{ minWidth: 60 }}
                      /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Work Experience */}
            <h3 className="text-xs font-bold uppercase tracking-widest text-blue-500 mb-5 pb-2 border-b border-gray-100 mt-8">
              Work Experience
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">
                  Total Experience
                </label>
                <input
                  className={inp}
                  placeholder="e.g. 3 years 6 months"
                  value={formData.totalExperience}
                  onChange={(e) => setFormData((p) => ({ ...p, totalExperience: e.target.value }))}
                  style={{ minWidth: 160 }}
                />
              </div>
              {(
                [
                  { label: "Current Designation", key: "currentDesignation", placeholder: "Your current job title" },
                  { label: "Technical Skill", key: "technicalSkill", placeholder: "Key skills / tools" },
                  { label: "Area of Interest", key: "areaOfInterest", placeholder: "" },
                  { label: "Expected Salary (LPA)", key: "expectedSalary", placeholder: "e.g. 9.0" },
                ] as const
              ).map(({ label, key, placeholder }) => (
                <div key={key}>
                  <label className="block text-xs font-medium text-gray-500 mb-1.5">{label}</label>
                  <input
                    className={inp}
                    placeholder={placeholder}
                    required
                    value={formData[key]}
                    onChange={(e) => setFormData((p) => ({ ...p, [key]: e.target.value }))}
                  />
                </div>
              ))}

              <div>
                <label className={`block text-xs font-medium mb-1.5 ${hasTotalExp ? "text-gray-500" : "text-gray-300"}`}>
                  Current Salary (LPA)
                </label>
                <input
                  className={inp}
                  placeholder="e.g. 6.5"
                  disabled={!hasTotalExp}
                  required={hasTotalExp}
                  value={formData.currentSalary}
                  onChange={(e) => setFormData((p) => ({ ...p, currentSalary: e.target.value }))}
                  style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed" }}
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Software Skill</label>
                {formData.softwareSkill === "Others" ? (
                  <div className="relative flex items-center">
                    <input
                      className={inp}
                      placeholder="Please specify"
                      value={formData.softwareSkillOther}
                      onChange={(e) => setFormData((p) => ({ ...p, softwareSkillOther: e.target.value }))}
                      style={{ paddingRight: "2rem" }}
                    />
                    <button
                      type="button"
                      onClick={() => setFormData((p) => ({ ...p, softwareSkill: "", softwareSkillOther: "" }))}
                      className="absolute right-2 text-gray-400 hover:text-gray-600 transition-colors"
                      title="Back to dropdown"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <select
                    className={inp}
                    value={formData.softwareSkill}
                    onChange={(e) => setFormData((p) => ({ ...p, softwareSkill: e.target.value }))}
                  >
                    <option value="">Select Software</option>
                    {["CERO", "SOLID WORKS", "2D CAD", "Others"].map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Work History Table */}
            <div className="overflow-x-auto mb-6">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {["From (Month, Year)", "To (Month, Year)", "Organisation (start with present)", "Designation", "Reason for Leaving"].map((h) => (
                      <th key={h} className="border border-gray-200 px-3 py-2.5 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {formData.workHistory.map((row, i) => (
                    <tr key={i} className="even:bg-gray-50/50">
                      <td className="border border-gray-200 px-2 py-1.5">
                        <input
                          type="month"
                          className={inp}
                          value={row.from}
                          onChange={(e) => updateWork(i, "from", e.target.value)}
                          disabled={!hasTotalExp}
                          style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed", minWidth: 130 }}
                        />
                      </td>
                      <td className="border border-gray-200 px-2 py-1.5"><input
                        type="month"
                        className={inp}
                        value={row.to}
                        onChange={(e) => updateWork(i, "to", e.target.value)}
                        disabled={!hasTotalExp}
                        style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed", minWidth: 130 }}
                      /> </td>
                      <td className="border border-gray-200 px-2 py-1.5"><input className={inp} placeholder="Company name" value={row.organisation} onChange={(e) => updateWork(i, "organisation", e.target.value)}
                        disabled={!hasTotalExp}
                        style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed", minWidth: 120 }} /></td>
                      <td className="border border-gray-200 px-2 py-1.5"><input className={inp} placeholder="Job title" value={row.designation} onChange={(e) => updateWork(i, "designation", e.target.value)} disabled={!hasTotalExp}
                        style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed", minWidth: 120 }} /></td>
                      <td className="border border-gray-200 px-2 py-1.5"><input className={inp} placeholder="Reason" value={row.reasonForLeaving} onChange={(e) => updateWork(i, "reasonForLeaving", e.target.value)} disabled={!hasTotalExp}
                        style={{ opacity: hasTotalExp ? 1 : 0.4, cursor: hasTotalExp ? "auto" : "not-allowed", minWidth: 140 }} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-48">
                <label className="block text-xs font-medium text-gray-500 mb-1.5">Notice Period (Months)</label>
                <input className={inp} placeholder="e.g. 1" value={formData.noticePeriod} onChange={(e) => setFormData((p) => ({ ...p, noticePeriod: e.target.value }))} />
              </div>
            </div>

            <div className="border-t border-gray-100 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-gray-400">
                By submitting this form you confirm that all information provided is accurate and complete.
              </p>

              {/* Show error if any */}
              {submitError && (
                <p className="text-red-500 text-xs mt-2">{submitError}</p>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-60 text-white font-semibold text-sm px-8 py-3 rounded-lg transition-colors flex-shrink-0"
              >
                {submitting ? "Submitting..." : <>Submit Application <ArrowRight className="h-4 w-4" /></>}
              </button>



            </div>
          </form>
        </div>
      </div>


      {/* ── Empty state ────────────────────────────────────── */}
      {!activeCategory && !submitted && (
        <div className="text-center py-20 text-gray-400">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <GraduationCap className="h-7 w-7 text-gray-300" />
          </div>
          <p className="font-semibold text-gray-500">Select a department above to explore open roles</p>
        </div>
      )}

    </div>
  );
}
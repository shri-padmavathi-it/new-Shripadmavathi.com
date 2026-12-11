"use client";
import React, { useState } from "react";
import { ChevronRight, MapPin, Clock, GraduationCap, ArrowRight, CheckCircle2, X } from "lucide-react";
import { useRouter } from "next/navigation";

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
  edu: { stream: string; school: string; month: string; percent: string }[];
  totalExperience: string;
  currentDesignation: string;
  technicalSkill: string;
  areaOfInterest: string;
  currentSalary: string;
  expectedSalary: string;
  workHistory: WorkRow[];
  noticePeriod: string;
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

const EDU_ROWS = ["10th", "12th", "Graduation", "Post Graduation", "Any Other"];

const defaultForm = (): FormData => ({
  date: new Date().toISOString().split("T")[0],
  fullName: "",
  mobileNumber: "",
  currentAddress: "",
  emailAddress: "",
  howDidYouHear: "",
  edu: EDU_ROWS.map(() => ({ stream: "", school: "", month: "", percent: "" })),
  totalExperience: "",
  currentDesignation: "",
  technicalSkill: "",
  areaOfInterest: "",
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
});

// ─── Main Component ───────────────────────────────────────────────────────────

export default function JobsPage() {
  const [activeCategory, setActiveCategory] = useState<JobCategory | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState<FormData>(defaultForm());
  const [submitted, setSubmitted] = useState(false);

  const filteredJobs = activeCategory ? jobs.filter((j) => j.category === activeCategory) : [];

const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setShowForm(false);
    setSelectedJob(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const handleApply = (job: Job) => {
  router.push(
  `/Careers/Jobs/Apply/${job.id}?interest=${encodeURIComponent(job.category)}`
);
};

  // shared input class
  const inp =
    "w-full border border-gray-300 rounded px-3 py-2 text-sm text-gray-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white";

  return (
    <div className="min-h-screen bg-white text-gray-800">

      {/* ── Hero Banner ────────────────────────────────────── */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white">
        <div className="container mx-auto py-12 px-4 text-center">
          <p className="text-sm font-medium tracking-widest uppercase text-white/80 mb-3">Careers</p>
          <h1 className="text-4xl md:text-5xl font-bold mb-3">Open Positions</h1>
          <p className="text-lg text-white/90 max-w-2xl mx-auto">
            Select your area of interest to explore current openings and apply directly.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 max-w-6xl">

        {/* ── Success Banner ─────────────────────────────────── */}
        {submitted && (
          <div className="mb-10 flex items-start gap-4 bg-green-50 border border-green-200 rounded-lg p-5">
            <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-green-800 text-base">Application Submitted Successfully!</p>
              <p className="text-green-700 text-sm mt-0.5">
                Thank you for applying. Our HR team will review your application and reach out to you shortly.
              </p>
            </div>
          </div>
        )}

        {/* ── Area of Interest ───────────────────────────────── */}
        <div className="mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-1">Area of Interest</h2>
          <p className="text-gray-500 text-sm mb-6">Select a department to view available roles.</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {(Object.keys(categoryMeta) as JobCategory[]).map((cat) => {
              const isActive = activeCategory === cat;
              const isBlue = categoryMeta[cat].color === "blue";
              return (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setSelectedJob(null); setShowForm(false); setSubmitted(false); }}
                  className={`rounded-lg border-2 px-5 py-4 text-left font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? isBlue
                        ? "border-blue-500 bg-blue-500 text-white shadow-md"
                        : "border-orange-500 bg-orange-500 text-white shadow-md"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-400 hover:shadow-sm"
                  }`}
                >
                  <span className={`block text-xs font-medium mb-1 ${isActive ? "text-white/70" : "text-gray-400"}`}>
                    Department
                  </span>
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Job Listings ───────────────────────────────────── */}
        {activeCategory && filteredJobs.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-6">
              <h2 className="text-xl font-bold text-gray-900">{activeCategory} Openings</h2>
              <span className="text-xs font-semibold bg-blue-100 text-blue-700 rounded-full px-3 py-1">
                {filteredJobs.length} role{filteredJobs.length !== 1 ? "s" : ""}
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredJobs.map((job) => {
                const isOrange = categoryMeta[job.category].color === "orange";
                const isSelected = selectedJob?.id === job.id;
                return (
                  <div
                    key={job.id}
                    onClick={() => { setSelectedJob(job); setShowForm(false); setTimeout(() => document.getElementById("jd-section")?.scrollIntoView({ behavior: "smooth" }), 80); }}
                    className={`rounded-lg border-2 p-6 cursor-pointer transition-all duration-200 ${
                      isSelected
                        ? isOrange
                          ? "border-orange-500 shadow-md"
                          : "border-blue-500 shadow-md"
                        : "border-gray-200 hover:border-gray-300 hover:shadow-sm"
                    } bg-white`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isOrange ? "bg-orange-100 text-orange-600" : "bg-blue-100 text-blue-600"}`}>
                        {job.category}
                      </span>
                      {isSelected && (
                        <span className={`text-xs font-semibold ${isOrange ? "text-orange-500" : "text-blue-500"}`}>Selected ✓</span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3">{job.title}</h3>
                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 rounded-full px-3 py-1">
                        <MapPin className="h-3 w-3" /> {job.location}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 rounded-full px-3 py-1">
                        <Clock className="h-3 w-3" /> {job.type}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 rounded-full px-3 py-1">
                        <GraduationCap className="h-3 w-3" /> {job.experience}
                      </span>
                    </div>
                    <p className="text-sm text-gray-500 line-clamp-2 mb-4">{job.description}</p>
                    <span className={`text-sm font-semibold flex items-center gap-1 ${isOrange ? "text-orange-500" : "text-blue-500"}`}>
                      View Details <ChevronRight className="h-4 w-4" />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Job Description ────────────────────────────────── */}
        {selectedJob && (
          <div id="jd-section" className="mb-10">
            <div className="rounded-lg border border-gray-200 overflow-hidden shadow-sm">
              {/* JD Header */}
              <div className={`${categoryMeta[selectedJob.category].color === "blue" ? "bg-blue-500" : "bg-orange-500"} text-white px-8 py-6`}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-sm text-white/70 font-medium mb-1">{selectedJob.category}</p>
                    <h2 className="text-2xl font-bold">{selectedJob.title}</h2>
                    <div className="flex flex-wrap gap-3 mt-3">
                      <span className="flex items-center gap-1.5 text-sm text-white/90"><MapPin className="h-4 w-4" />{selectedJob.location}</span>
                      <span className="flex items-center gap-1.5 text-sm text-white/90"><Clock className="h-4 w-4" />{selectedJob.type}</span>
                      <span className="flex items-center gap-1.5 text-sm text-white/90"><GraduationCap className="h-4 w-4" />{selectedJob.experience}</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleApply(selectedJob)}
                    className="flex items-center gap-2 bg-white text-gray-900 font-semibold text-sm px-6 py-3 rounded-lg hover:bg-gray-50 transition-colors flex-shrink-0"
                  >
                    Apply for Job <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* JD Body */}
              <div className="bg-white p-8">
                <p className="text-gray-600 text-sm leading-relaxed mb-8 border-l-4 border-blue-500 pl-4">
                  {selectedJob.description}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Key Responsibilities</h3>
                    <ul className="space-y-3">
                      {selectedJob.responsibilities.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <ChevronRight className="h-4 w-4 text-orange-500 flex-shrink-0 mt-0.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Requirements</h3>
                    <ul className="space-y-3">
                      {selectedJob.requirements.map((r, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <ChevronRight className="h-4 w-4 text-blue-500 flex-shrink-0 mt-0.5" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <button
                    onClick={() => handleApply(selectedJob)}
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-7 py-3 rounded-lg transition-colors"
                  >
                    Apply for Job <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

    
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
    </div>
  );
}
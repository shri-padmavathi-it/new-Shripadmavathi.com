"use client";
import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, XCircle } from "lucide-react";

interface AppDetail {
  id: number;
  full_name: string;
  email_address: string;
  mobile_number: string;
  current_address: string;
  how_did_you_hear: string;
  area_of_interest: string;
  current_designation: string;
  total_experience: string;
  technical_skill: string;
  software_skill: string;
  current_salary: string;
  expected_salary: string;
  notice_period: string;
  status: string;
  approved_by: string | null;
  approved_at: string | null;
  submitted_at: string;
  date: string;
  education: { class_level: string; stream: string; school: string; month_year: string; percentage: string }[];
  workHistory: { from_date: string; to_date: string; organisation: string; designation: string; reason_for_leaving: string }[];
}

const statusColor: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  Approved: "bg-green-100 text-green-700 border-green-200",
  Rejected: "bg-red-100 text-red-700 border-red-200",
};

export default function ApplicationDetail() {
  const router = useRouter();
  const params = useParams();
  const [app, setApp] = useState<AppDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [actioning, setActioning] = useState(false);
  const [confirmAction, setConfirmAction] = useState<"Approved" | "Rejected" | null>(null);

  useEffect(() => {
    fetch(`/api/hr/application/${params.id}`)
      .then((r) => {
        if (r.status === 401) { router.push("/hr/login"); return null; }
        return r.json();
      })
      .then((data) => {
        if (data?.success) setApp(data.data);
        setLoading(false);
      });
  }, [params.id]);

  const handleAction = async (status: "Approved" | "Rejected") => {
    setActioning(true);
    const res = await fetch(`/api/hr/application/${params.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (data.success) {
      setApp((prev) => prev ? { ...prev, status } : prev);
    }
    setConfirmAction(null);
    setActioning(false);
  };

  const Field = ({ label, value }: { label: string; value?: string | null }) => (
    <div>
      <p className="text-xs text-gray-400 font-medium mb-0.5">{label}</p>
      <p className="text-sm text-gray-800">{value || "—"}</p>
    </div>
  );

  if (loading) return <div className="min-h-screen flex items-center justify-center text-gray-400">Loading...</div>;
  if (!app) return <div className="min-h-screen flex items-center justify-center text-gray-400">Application not found.</div>;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-4 flex items-center gap-4">
        <button onClick={() => router.push("/hr/dashboard")} className="text-white/80 hover:text-white">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div>
          <h1 className="text-lg font-bold">Application Detail</h1>
          <p className="text-white/70 text-xs">#{app.id} · {app.full_name}</p>
        </div>
        <div className="ml-auto flex items-center gap-3">
          {/* <span className={`text-xs px-3 py-1 rounded-full font-semibold border ${statusColor[app.status]}`}>
            {app.status} */}
          {/* </span> */}
          {/* {app.status === "Pending" && (
            <>
              <button
                onClick={() => setConfirmAction("Approved")}
                className="flex items-center gap-1.5 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
              >
                <CheckCircle2 className="h-3.5 w-3.5" /> Approve
              </button>
              <button
                onClick={() => setConfirmAction("Rejected")}
                className="flex items-center gap-1.5 bg-red-500 hover:bg-red-600 text-white text-xs font-semibold px-4 py-2 rounded transition-colors"
              >
                <XCircle className="h-3.5 w-3.5" /> Reject
              </button>
            </>
          )} */}
        </div>
      </div>

      {/* Approval info banner */}
      {/* {app.status !== "Pending" && (
        <div className={`px-6 py-3 text-sm flex items-center gap-2 ${app.status === "Approved" ? "bg-green-50 text-green-700 border-b border-green-200" : "bg-red-50 text-red-700 border-b border-red-200"}`}>
          {app.status === "Approved" ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
          {app.status} by <strong>{app.approved_by}</strong> on {app.approved_at ? new Date(app.approved_at).toLocaleString("en-IN") : "—"}
        </div>
      )} */}

      <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">

        {/* Personal Info */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-blue-500 text-white px-6 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider">Personal Information</h2>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-5">
            <Field label="Full Name" value={app.full_name} />
            <Field label="Email Address" value={app.email_address} />
            <Field label="Mobile Number" value={app.mobile_number} />
            <Field label="Current Address" value={app.current_address} />
            <Field label="How did they hear" value={app.how_did_you_hear} />
            <Field label="Applied On" value={new Date(app.submitted_at).toLocaleDateString("en-IN")} />
          </div>
        </div>

        {/* Education */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-orange-500 text-white px-6 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider">Educational Qualifications</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50">
                  {["Class", "Stream", "Institution", "Month & Year", "%"].map((h) => (
                    <th key={h} className="border border-gray-200 px-4 py-2.5 text-left text-xs font-semibold text-gray-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {app.education.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-6 text-gray-400 text-xs">No education records.</td></tr>
                ) : app.education.map((e, i) => (
                  <tr key={i} className="even:bg-gray-50/50">
                    <td className="border border-gray-200 px-4 py-2 text-xs font-medium text-gray-600">{e.class_level}</td>
                    <td className="border border-gray-200 px-4 py-2 text-gray-700">{e.stream}</td>
                    <td className="border border-gray-200 px-4 py-2 text-gray-700">{e.school}</td>
                    <td className="border border-gray-200 px-4 py-2 text-gray-700">{e.month_year}</td>
                    <td className="border border-gray-200 px-4 py-2 text-gray-700">{e.percentage}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Work Experience */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="bg-blue-500 text-white px-6 py-3">
            <h2 className="text-sm font-bold uppercase tracking-wider">Work Experience</h2>
          </div>
          <div className="p-6 grid grid-cols-2 md:grid-cols-3 gap-5 mb-4">
            <Field label="Total Experience" value={app.total_experience} />
            <Field label="Current Designation" value={app.current_designation} />
            <Field label="Technical Skill" value={app.technical_skill} />
            <Field label="Software Skill" value={app.software_skill} />
            <Field label="Area of Interest" value={app.area_of_interest} />
            <Field label="Current Salary (LPA)" value={app.current_salary} />
            <Field label="Expected Salary (LPA)" value={app.expected_salary} />
            <Field label="Notice Period" value={app.notice_period ? `${app.notice_period} months` : "—"} />
          </div>

          {/* Work History */}
          {app.workHistory.length > 0 && (
            <div className="border-t border-gray-100 overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-gray-50">
                    {["From", "To", "Organisation", "Designation", "Reason for Leaving"].map((h) => (
                      <th key={h} className="border border-gray-200 px-4 py-2.5 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {app.workHistory.map((w, i) => (
                    <tr key={i} className="even:bg-gray-50/50">
                      <td className="border border-gray-200 px-4 py-2 text-gray-700">{w.from_date}</td>
                      <td className="border border-gray-200 px-4 py-2 text-gray-700">{w.to_date}</td>
                      <td className="border border-gray-200 px-4 py-2 text-gray-700">{w.organisation}</td>
                      <td className="border border-gray-200 px-4 py-2 text-gray-700">{w.designation}</td>
                      <td className="border border-gray-200 px-4 py-2 text-gray-700">{w.reason_for_leaving}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Confirm Modal */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl p-6 w-80">
            <h3 className="font-bold text-gray-800 mb-2">
              {confirmAction === "Approved" ? "Approve" : "Reject"} Application?
            </h3>
            <p className="text-sm text-gray-500 mb-5">
              Are you sure you want to <strong>{confirmAction === "Approved" ? "approve" : "reject"}</strong> the application of <strong>{app.full_name}</strong>? This will be recorded with your name.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => handleAction(confirmAction)}
                disabled={actioning}
                className={`flex-1 text-sm font-semibold py-2 rounded text-white transition-colors disabled:opacity-60 ${confirmAction === "Approved" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"}`}
              >
                {actioning ? "Processing..." : "Confirm"}
              </button>
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 text-sm font-semibold py-2 rounded border border-gray-200 text-gray-600 hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
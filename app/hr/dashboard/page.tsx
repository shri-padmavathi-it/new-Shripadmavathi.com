"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

interface Application {
  id: number;
  full_name: string;
  email_address: string;
  mobile_number: string;
  area_of_interest: string;
  current_designation: string;
  total_experience: string;
  status: string;
    software_skill: string;       
  expected_salary: string; 
  approved_by: string | null;
  approved_at: string | null;
  submitted_at: string;
  
}

const statusColor: Record<string, string> = {
  Pending: "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};

export default function HRDashboard() {
  const router = useRouter();
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
const [filterSoftware, setFilterSoftware] = useState("All");

  useEffect(() => {
    fetch("/api/hr/applications")
      .then((r) => {
        if (r.status === 401) { router.push("/hr/login"); return null; }
        return r.json();
      })
      .then((data) => {
        if (data?.success) setApplications(data.data);
        setLoading(false);
      });
  }, []);

  const handleLogout = async () => {
    await fetch("/api/hr/logout", { method: "POST" });
    router.push("/hr/login");
  };

const filtered = applications.filter((a) => {
  const matchSearch =
    a.full_name.toLowerCase().includes(search.toLowerCase()) ||
    a.email_address.toLowerCase().includes(search.toLowerCase()) ||
    a.area_of_interest.toLowerCase().includes(search.toLowerCase());
  const matchSoftware = filterSoftware === "All" || a.software_skill === filterSoftware;
  // const matchStatus = filterStatus === "All" || a.status === filterStatus;
  return matchSearch && matchSoftware;
});

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-gradient-to-r from-blue-600 to-orange-500 text-white px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">HR Portal</h1>
          <p className="text-white/80 text-xs">Applications Dashboard</p>
        </div>
        <button
          onClick={handleLogout}
          className="text-sm bg-white/20 hover:bg-white/30 px-4 py-2 rounded transition-colors"
        >
          Logout
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
<div className="flex flex-col md:flex-row gap-3 mb-5">
  <input
    type="text"
    placeholder="Search by name, email, or department..."
    className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
  />
  <select
    className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
    value={filterSoftware}
    onChange={(e) => setFilterSoftware(e.target.value)}
  >
    {["All", "CERO", "SOLID WORKS", "2D CAD", "Others"].map((s) => (
      <option key={s}>{s}</option>
    ))}
  </select>
  {/* Status filter - commented out for now */}
  {/* <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
    {["All", "Pending", "Approved", "Rejected"].map((s) => <option key={s}>{s}</option>)}
  </select> */}
</div>

        {/* Filters */}
        {/* <div className="flex flex-col md:flex-row gap-3 mb-5">
          <input
            type="text"
            placeholder="Search by name, email, or department..."
            className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            value={filterSoftware}
            onChange={(e) => setFilterSoftware(e.target.value)}
          >
            {["All", "Pending", "Approved", "Rejected"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div> */}

        {/* Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
{["#", "Name", "Email", "Department", "Software Skill", "Experience", "Expected Salary (LPA)", "Submitted", "Action"].map((h) => (
  <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 whitespace-nowrap">{h}</th>
))}
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr><td colSpan={9} className="text-center py-12 text-gray-400">Loading...</td></tr>
                ) : filtered.length === 0 ? (
                  <tr><td colSpan={9} className="text-center py-12 text-gray-400">No applications found.</td></tr>
                ) : filtered.map((a, idx) => (
<tr key={a.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
  <td className="px-4 py-3 text-gray-400 text-xs">{idx + 1}</td>
  <td className="px-4 py-3 font-medium text-gray-800">{a.full_name}</td>
  <td className="px-4 py-3 text-gray-500">{a.email_address}</td>
  <td className="px-4 py-3">
    <span className="bg-blue-50 text-blue-600 text-xs px-2 py-1 rounded-full font-medium">
      {a.area_of_interest}
    </span>
  </td>
  <td className="px-4 py-3 text-gray-500">{a.software_skill || "—"}</td>
  <td className="px-4 py-3 text-gray-500">{a.total_experience || "—"}</td>
  <td className="px-4 py-3 text-gray-500">{a.expected_salary ? `₹${a.expected_salary} LPA` : "—"}</td>
  <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">
    {new Date(a.submitted_at).toLocaleDateString("en-IN")}
  </td>
  <td className="px-4 py-3">
    <button
      onClick={() => router.push(`/hr/application/${a.id}`)}
      className="text-xs text-blue-500 hover:text-blue-700 font-semibold"
    >
      View →
    </button>
  </td>
</tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
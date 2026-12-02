import { useEffect, useState } from "react";

interface Company {
  id: number;
  name: string;
}

interface Application {
  id: number;
  companyId: number;
  companyName: string;
  jobRole: string;
  status: string;
  appliedDate: string | null;
  notes: string;
}

function ApplicationList() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);

  const [companyId, setCompanyId] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [status, setStatus] = useState("Applied");
  const [appliedDate, setAppliedDate] = useState("");
  const [notes, setNotes] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch saved companies
  const fetchCompanies = async () => {
    const response = await fetch("http://localhost:8080/api/companies");

    if (!response.ok) {
      throw new Error("Failed to fetch companies");
    }

    const data: Company[] = await response.json();
    setCompanies(data);
  };

  // Fetch applications
  const fetchApplications = async () => {
    const response = await fetch("http://localhost:8080/api/applications");

    if (!response.ok) {
      throw new Error("Failed to fetch applications");
    }

    const data: Application[] = await response.json();
    setApplications(data);
  };

  // Load data when component starts
  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      await Promise.all([
        fetchCompanies(),
        fetchApplications(),
      ]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Create application
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setError("");
      setMessage("");

      const response = await fetch("http://localhost:8080/api/applications", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          companyId: Number(companyId),
          jobRole,
          status,
          appliedDate: appliedDate || null,
          notes,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to create application");
      }

      setMessage("Application added successfully!");

      // Reset form
      setCompanyId("");
      setJobRole("");
      setStatus("Applied");
      setAppliedDate("");
      setNotes("");

      // Refresh application list
      await fetchApplications();

    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">
            Job Applications
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track and manage your job applications.
          </p>
        </div>

        {/* Add Application Form */}
        <div className="mb-8 rounded-lg border border-gray-200 bg-white p-6">

          <h2 className="mb-5 text-lg font-semibold text-gray-900">
            Add Application
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid gap-5 md:grid-cols-2">

              {/* Company Dropdown */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Select Company
                </label>

                <select
                  value={companyId}
                  onChange={(e) => setCompanyId(e.target.value)}
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="">Choose a company</option>

                  {companies.map((company) => (
                    <option key={company.id} value={company.id}>
                      {company.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Job Role */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Job Role
                </label>

                <input
                  type="text"
                  value={jobRole}
                  onChange={(e) => setJobRole(e.target.value)}
                  placeholder="Java Software Engineer"
                  required
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Status
                </label>

                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="Applied">Applied</option>
                  <option value="Online Assessment">Online Assessment</option>
                  <option value="Interview">Interview</option>
                  <option value="Selected">Selected</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>

              {/* Applied Date */}
              <div>
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Applied Date
                </label>

                <input
                  type="date"
                  value={appliedDate}
                  onChange={(e) => setAppliedDate(e.target.value)}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              {/* Notes */}
              <div className="md:col-span-2">
                <label className="mb-2 block text-sm font-medium text-gray-700">
                  Notes
                </label>

                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Enter application notes..."
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

            </div>

            <button
              type="submit"
              disabled={companies.length === 0}
              className="mt-5 rounded-lg bg-gray-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-gray-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Save Application
            </button>

          </form>

          {message && (
            <p className="mt-4 text-sm text-green-600">{message}</p>
          )}

          {error && (
            <p className="mt-4 text-sm text-red-600">{error}</p>
          )}

          {companies.length === 0 && !loading && (
            <p className="mt-3 text-sm text-orange-600">
              No saved companies found. Add a company first.
            </p>
          )}

        </div>

        {/* Application List */}
        <div className="rounded-lg border border-gray-200 bg-white">

          <div className="flex items-center justify-between border-b border-gray-200 p-5">

            <h2 className="text-lg font-semibold text-gray-900">
              All Applications
            </h2>

            <button
              onClick={loadData}
              className="rounded-lg border border-gray-300 px-4 py-2 text-sm hover:bg-gray-50"
            >
              Refresh
            </button>

          </div>

          {loading ? (
            <p className="p-8 text-center text-gray-500">
              Loading applications...
            </p>
          ) : applications.length === 0 ? (
            <p className="p-8 text-center text-gray-500">
              No applications found.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left text-sm">

                <thead className="bg-gray-50 text-gray-600">
                  <tr>
                    <th className="px-5 py-4">Company</th>
                    <th className="px-5 py-4">Job Role</th>
                    <th className="px-5 py-4">Status</th>
                    <th className="px-5 py-4">Applied Date</th>
                    <th className="px-5 py-4">Notes</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-200">

                  {applications.map((application) => (
                    <tr key={application.id} className="hover:bg-gray-50">

                      <td className="px-5 py-4 font-medium text-gray-900">
                        {application.companyName}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {application.jobRole}
                      </td>

                      <td className="px-5 py-4">
                        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                          {application.status}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {application.appliedDate || "-"}
                      </td>

                      <td className="px-5 py-4 text-gray-600">
                        {application.notes || "-"}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>
          )}

          <div className="border-t border-gray-200 p-4 text-sm text-gray-500">
            Total applications: {applications.length}
          </div>

        </div>

      </div>
    </div>
  );
}

export default ApplicationList;

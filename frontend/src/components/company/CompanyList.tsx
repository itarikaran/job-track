import { useEffect, useState } from "react";

interface Company {
  id: number;
  name: string;
  district: string;
  address: string;
  lastApplied: string | null;
  notes: string;
}

function CompanyList() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch companies from backend
  const fetchCompanies = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:8080/api/companies");

      if (!response.ok) {
        throw new Error("Failed to fetch companies");
      }

      const data: Company[] = await response.json();

      setCompanies(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  // Run when component loads
  useEffect(() => {
    fetchCompanies();
  }, []);

  // Filter companies
  const filteredCompanies = companies.filter((company) =>
    `${company.name} ${company.district}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Companies
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your target companies.
            </p>
          </div>

          <button
            onClick={fetchCompanies}
            className="rounded-lg bg-gray-900 px-4 py-2 text-sm text-white hover:bg-gray-700"
          >
            Refresh
          </button>
        </div>

        {/* Search */}
        <div className="mb-5">
          <input
            type="text"
            placeholder="Search by company name or district..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          />
        </div>

        {/* Loading */}
        {loading && (
          <p className="py-8 text-center text-gray-500">
            Loading companies...
          </p>
        )}

        {/* Error */}
        {!loading && error && (
          <p className="rounded-lg bg-red-100 p-4 text-red-700">
            {error}
          </p>
        )}

        {/* Company Table */}
        {!loading && !error && (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white">

            <table className="w-full text-left text-sm">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="px-5 py-4">Company Name</th>
                  <th className="px-5 py-4">District</th>
                  <th className="px-5 py-4">Address</th>
                  <th className="px-5 py-4">Last Applied</th>
                  <th className="px-5 py-4">Notes</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">

                {filteredCompanies.map((company) => (
                  <tr key={company.id} className="hover:bg-gray-50">

                    <td className="px-5 py-4 font-medium text-gray-900">
                      {company.name}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {company.district || "-"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {company.address || "-"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {company.lastApplied || "Not applied"}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {company.notes || "-"}
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>

            {/* Empty State */}
            {filteredCompanies.length === 0 && (
              <p className="py-8 text-center text-gray-500">
                No companies found.
              </p>
            )}

          </div>
        )}

        {/* Company Count */}
        {!loading && !error && (
          <p className="mt-4 text-sm text-gray-500">
            Total companies: {filteredCompanies.length}
          </p>
        )}

      </div>
    </div>
  );
}

export default CompanyList;

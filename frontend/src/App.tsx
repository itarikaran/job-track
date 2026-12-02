import { useState } from "react";
import CompanyList from "./components/company/CompanyList";
import ApplicationList from "./components/application/ApplicationList";

function App() {
  const [activePage, setActivePage] = useState("companies");

  return (
    <div>
      {/* Navigation */}
      <nav className="flex gap-4 border-b bg-white px-6 py-4">
        <button
          onClick={() => setActivePage("companies")}
          className={`font-medium ${
            activePage === "companies"
              ? "text-blue-600"
              : "text-gray-600"
          }`}
        >
          Companies
        </button>

        <button
          onClick={() => setActivePage("applications")}
          className={`font-medium ${
            activePage === "applications"
              ? "text-blue-600"
              : "text-gray-600"
          }`}
        >
          Applications
        </button>
      </nav>

      {/* Pages */}
      {activePage === "companies" && <CompanyList />}
      {activePage === "applications" && <ApplicationList />}
    </div>
  );
}

export default App;

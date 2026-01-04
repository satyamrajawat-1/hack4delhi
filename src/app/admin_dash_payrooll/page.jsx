"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminDashPayroollPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("Payrun");

  // Sample payroll data
  const payrollData = [
    {
      id: 1,
      payPeriod: "Oct 2025",
      employee: "Employee",
      employerCost: "₹ 50,000",
      basicWage: "₹ 25,000",
      grossWage: "₹ 50,000",
      netWage: "₹ 43,800.00",
      status: "Done",
    },
    {
      id: 2,
      payPeriod: "Oct 2025",
      employee: "Employee",
      employerCost: "₹ 50,000",
      basicWage: "₹ 25,000",
      grossWage: "₹ 50,000",
      netWage: "₹ 43,800.00",
      status: "Done",
    },
    {
      id: 3,
      payPeriod: "Oct 2025",
      employee: "Employee",
      employerCost: "₹ 50,000",
      basicWage: "₹ 25,000",
      grossWage: "₹ 50,000",
      netWage: "₹ 43,800.00",
      status: "Done",
    },
  ];

  const handleNavigation = (item) => {
    if (item === "Employees") {
      router.push("/admin_dash_emp");
    } else if (item === "Attendance") {
      router.push("/admin_dash_attend");
    } else if (item === "Time Off") {
      router.push("/admin_dash_timeoff");
    } else if (item === "Payroll") {
      router.push("/admin_dash_payroll");
    }
  };

  
  const totalEmployerCost = payrollData.reduce(
    (sum, item) => sum + parseInt(item.employerCost.replace(/[₹,\s]/g, "")),
    0
  );
  const totalGross = payrollData.reduce(
    (sum, item) => sum + parseInt(item.grossWage.replace(/[₹,\s]/g, "")),
    0
  );
  const totalNet = payrollData.reduce(
    (sum, item) => sum + parseFloat(item.netWage.replace(/[₹,\s]/g, "")),
    0
  );

  const formatCurrency = (amount) => {
    return `₹ ${amount.toLocaleString("en-IN")}`;
  };

  return (
    <div className="flex h-screen bg-white">
      
      <aside className="w-60 bg-[#714b67] text-white p-6 flex flex-col">
        <h2 className="text-lg font-semibold mb-8">Company Name & Logo</h2>
        <nav className="flex flex-col gap-3 text-sm">
          {["Employees", "Attendance", "Time Off", "Payroll", "Reports", "Settings"].map(
            (item) => (
              <button
                key={item}
                onClick={() => handleNavigation(item)}
                className={`text-left py-2 px-3 rounded transition ${
                  item === "Payroll"
                    ? "bg-blue-400 text-white"
                    : "hover:bg-white/20"
                }`}
              >
                {item}
              </button>
            )
          )}
        </nav>
      </aside>

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="flex justify-between items-center bg-white p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-600">Company Name & Logo</h2>
          <div className="flex items-center gap-4">
            <div className="flex border-b border-gray-200">
              <button
                onClick={() => setActiveTab("Dashboard")}
                className={`px-6 py-3 font-semibold text-sm transition ${
                  activeTab === "Dashboard"
                    ? "text-[#714b67] border-b-2 border-[#714b67] bg-[#714b67]/5"
                    : "text-gray-600 hover:text-[#714b67] hover:bg-gray-50"
                }`}
              >
                Dashboard
              </button>
              <button
                onClick={() => setActiveTab("Payrun")}
                className={`px-6 py-3 font-semibold text-sm transition ${
                  activeTab === "Payrun"
                    ? "text-gray-800 bg-pink-100 border-b-2 border-red-400"
                    : "text-gray-600 hover:text-[#714b67] hover:bg-gray-50"
                }`}
              >
                Payrun
              </button>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <button
              onClick={() => router.push("/profile")}
              className="w-4 h-4 bg-blue-400 rounded hover:opacity-80 transition cursor-pointer"
              title="View Profile"
            ></button>
          </div>
        </header>

        
        {activeTab === "Payrun" && (
          <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
            
            <div className="mb-6">
              <div className="flex items-center gap-4 mb-2">
                <button className="bg-[#714b67] text-white px-6 py-2 rounded-md font-semibold hover:opacity-90 transition">
                  Payrun
                </button>
                <button className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-semibold hover:bg-gray-400 transition">
                  Validate
                </button>
              </div>
              <p className="text-xs text-gray-500 italic">
                button, all employee payslips are created automatically
              </p>
            </div>

            
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#714b67] mb-4">Payrun Oct 2025</h3>
                  <div className="flex items-center gap-6">
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Employer Cost</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {formatCurrency(totalEmployerCost)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Gross</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {formatCurrency(totalGross)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-1">Net</p>
                      <p className="text-lg font-semibold text-gray-800">
                        {formatCurrency(totalNet)}
                      </p>
                    </div>
                  </div>
                </div>
                <button className="bg-green-500 text-white px-6 py-2 rounded-md font-semibold hover:bg-green-600 transition">
                  Done
                </button>
              </div>
            </div>

            
            <div className="bg-white rounded-lg shadow-md overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b-2 border-gray-200">
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Pay Period
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Employee
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Employer Cost
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Basic Wage
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Gross Wage
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                        Net Wage
                      </th>
                      <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                        Status
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {payrollData.map((row, index) => (
                      <tr
                        key={row.id}
                        className={`border-b border-gray-200 ${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        } hover:bg-gray-100 transition`}
                      >
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.payPeriod}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.employee}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.employerCost}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.basicWage}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.grossWage}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                          {row.netWage}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-800">
                          <button className="bg-green-500 text-white px-4 py-1 rounded-md text-xs font-semibold hover:bg-green-600 transition">
                            Done
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            
            <div className="mt-4">
              <p className="text-xs text-gray-500 italic">
                Employer cost represents the employee's monthly wage
              </p>
            </div>
          </div>
        )}

        
        {activeTab === "Dashboard" && (
          <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-gray-500 text-center py-12">
                Dashboard content will be displayed here
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}


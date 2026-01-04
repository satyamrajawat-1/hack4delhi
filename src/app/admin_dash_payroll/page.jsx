"use client";
import React, { useState } from "react";
import Navigation from "../components/Navigation";

export default function AdminDashPayrollPage() {
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [employerCostView, setEmployerCostView] = useState("Monthly");
  const [employeeCountView, setEmployeeCountView] = useState("Monthly");

  // Sample data for bar charts
  const employerCostData = [
    { month: "Jan 2025", value: 50 },
    { month: "Feb 2025", value: 75 },
    { month: "Mar 2025", value: 100 },
  ];

  const employeeCountData = [
    { month: "Jan 2025", value: 50 },
    { month: "Feb 2025", value: 75 },
    { month: "Mar 2025", value: 100 },
  ];

  // Sample payroll data for Payrun tab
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
      
      <Navigation />

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <div className="bg-gray-100 px-4 py-2 border-b border-gray-200">
          <p className="text-sm text-gray-600 text-center">
            The Payroll Dashboard contains warnings, pay run information, and statistics related to
            employee and employer costs.
          </p>
        </div>

        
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

        
        {activeTab === "Dashboard" && (
          <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
            <div className="grid grid-cols-2 gap-6">
              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-[#714b67] mb-4">Warnings</h3>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="block text-blue-600 underline hover:text-blue-800 transition"
                  >
                    1 Employee without Bank A/c
                  </a>
                  <a
                    href="#"
                    className="block text-blue-600 underline hover:text-blue-800 transition"
                  >
                    1 Employee without Manager
                  </a>
                </div>
              </div>

              
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-semibold text-[#714b67] mb-4">Payrun</h3>
                <div className="space-y-3">
                  <a
                    href="#"
                    className="block text-blue-600 underline hover:text-blue-800 transition"
                  >
                    Payrun for Oct 2025 (3 Payslip)
                  </a>
                  <a
                    href="#"
                    className="block text-blue-600 underline hover:text-blue-800 transition"
                  >
                    Payrun for Sept 2025 (3 Payslip)
                  </a>
                </div>
              </div>

              
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-[#714b67]">Employer cost</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEmployerCostView("Annually")}
                      className={`px-3 py-1 text-xs font-semibold rounded transition ${
                        employerCostView === "Annually"
                          ? "bg-[#714b67] text-white"
                          : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                      }`}
                    >
                      Annually
                    </button>
                    <button
                      onClick={() => setEmployerCostView("Monthly")}
                      className={`px-3 py-1 text-xs font-semibold rounded transition flex items-center gap-1 ${
                        employerCostView === "Monthly"
                          ? "bg-[#714b67] text-white"
                          : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                      }`}
                    >
                      Monthly
                      {employerCostView === "Monthly" && (
                        <span className="text-xs">👁</span>
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-4">
                  {employerCostData.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 min-w-20">{item.month}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            index === 2
                              ? "bg-blue-400"
                              : "bg-blue-300"
                          }`}
                          style={{ width: `${item.value}%` }}
                        >
                          {index < 2 && (
                            <div 
                              className="absolute inset-0 opacity-30"
                              style={{
                                backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                                backgroundSize: '8px 8px'
                              }}
                            ></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-[#714b67]">Employee Count</h3>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEmployeeCountView("Annually")}
                      className={`px-3 py-1 text-xs font-semibold rounded transition ${
                        employeeCountView === "Annually"
                          ? "bg-[#714b67] text-white"
                          : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                      }`}
                    >
                      Annually
                    </button>
                    <button
                      onClick={() => setEmployeeCountView("Monthly")}
                      className={`px-3 py-1 text-xs font-semibold rounded transition flex items-center gap-1 ${
                        employeeCountView === "Monthly"
                          ? "bg-[#714b67] text-white"
                          : "bg-gray-200 text-gray-600 hover:bg-gray-300"
                      }`}
                    >
                      Monthly
                      {employeeCountView === "Monthly" && (
                        <span className="text-xs">👁</span>
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-4">
                  {employeeCountData.map((item, index) => (
                    <div key={index} className="flex items-center gap-4">
                      <span className="text-sm text-gray-600 min-w-20">{item.month}</span>
                      <div className="flex-1 bg-gray-200 rounded-full h-6 relative overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            index === 0
                              ? "bg-blue-300"
                              : "bg-blue-400"
                          }`}
                          style={{ width: `${item.value}%` }}
                        >
                          {index === 0 && (
                            <div 
                              className="absolute inset-0 opacity-30"
                              style={{
                                backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                                backgroundSize: '8px 8px'
                              }}
                            ></div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

       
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
      </div>
    </div>
  );
}


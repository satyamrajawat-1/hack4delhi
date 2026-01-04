"use client";
import React, { useState } from "react";
import { ChevronDown, Printer } from "lucide-react";
import Navigation from "../components/Navigation";

export default function AdminDashReportsPage() {
  const [selectedEmployee, setSelectedEmployee] = useState("");
  const [selectedYear, setSelectedYear] = useState("");

  // Sample data for dropdowns
  const employees = ["Employee 1", "Employee 2", "Employee 3", "All Employees"];
  const years = ["2025", "2024", "2023", "2022"];

  return (
    <div className="flex h-screen bg-white">
      
      <Navigation />

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="flex justify-center items-center bg-white p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#714b67]">Reports</h1>
        </header>

        
        <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
          
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-[#714b67] mb-4">Report</h1>
          </div>

          
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800">Salary Statement Report</h2>
              <button className="bg-gray-300 text-gray-800 px-6 py-2 rounded-md font-semibold hover:bg-gray-400 transition flex items-center gap-2">
                <Printer size={18} />
                Print
              </button>
            </div>

            
            <div className="grid grid-cols-2 gap-6">
              {/* Employee Name Dropdown */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Employee Name:
                </label>
                <div className="relative">
                  <select
                    value={selectedEmployee}
                    onChange={(e) => setSelectedEmployee(e.target.value)}
                    className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-2 pr-8 bg-transparent text-gray-800 appearance-none"
                  >
                    <option value="">Select Employee</option>
                    {employees.map((emp, index) => (
                      <option key={index} value={emp}>
                        {emp}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Year</label>
                <div className="relative">
                  <select
                    value={selectedYear}
                    onChange={(e) => setSelectedYear(e.target.value)}
                    className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-2 pr-8 bg-transparent text-gray-800 appearance-none"
                  >
                    <option value="">Select Year</option>
                    {years.map((year, index) => (
                      <option key={index} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>
            </div>
          </div>

          
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-500 text-center py-12">
              Report content will be displayed here based on selected filters
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}


"use client";
import React from "react";
import { User, Search } from "lucide-react";
import Navigation from "../components/Navigation";

export default function AdminDashEmpPage() {
  // Sample employee data
  const employees = [
    { id: 1, name: "Employee Name" },
    { id: 2, name: "Employee Name" },
    { id: 3, name: "Employee Name" },
    { id: 4, name: "Employee Name" },
    { id: 5, name: "Employee Name" },
    { id: 6, name: "Employee Name" },
    { id: 7, name: "Employee Name" },
    { id: 8, name: "Employee Name" },
    { id: 9, name: "Employee Name" },
  ];

  return (
    <div className="flex h-screen bg-white">
      
      <Navigation />

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="flex justify-between items-center bg-white p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#714b67]">Employees</h1>
          <div className="flex items-center gap-4">
            <button className="bg-[#714b67] text-white px-4 py-2 rounded-md font-semibold hover:opacity-90 transition">
              NEW
            </button>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#714b67] w-64"
              />
            </div>
          </div>
        </header>

        
        <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center relative hover:shadow-lg transition"
              >
                
                <div className="absolute top-3 right-3 w-3 h-3 rounded-full border border-gray-300"></div>

                
                <div className="w-24 h-24 bg-blue-400 rounded-lg flex items-center justify-center mb-4">
                  <User className="text-white" size={48} />
                </div>

                
                <h3 className="text-lg font-semibold text-gray-800 text-center">
                  {employee.name}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}


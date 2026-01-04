"use client";
import React, { useState } from "react";
import { Search } from "lucide-react";
import Navigation from "../components/Navigation";

export default function AdminDashTimeoffPage() {
  const [activeTab, setActiveTab] = useState("Time Off");

  // Sample time off data
  const timeOffRequests = [
    {
      id: 1,
      name: "Emp Name",
      startDate: "28/10/2025",
      endDate: "28/10/2025",
      type: "Paid time Off",
      status: "pending",
    },
    {
      id: 2,
      name: "Emp Name",
      startDate: "01/11/2025",
      endDate: "05/11/2025",
      type: "Sick time off",
      status: "pending",
    },
    {
      id: 3,
      name: "Emp Name",
      startDate: "10/11/2025",
      endDate: "12/11/2025",
      type: "Paid time Off",
      status: "pending",
    },
    {
      id: 4,
      name: "Emp Name",
      startDate: "15/11/2025",
      endDate: "15/11/2025",
      type: "Sick time off",
      status: "pending",
    },
    {
      id: 5,
      name: "Emp Name",
      startDate: "20/11/2025",
      endDate: "22/11/2025",
      type: "Paid time Off",
      status: "pending",
    },
  ];

  return (
    <div className="flex h-screen bg-white">
      
      <Navigation />

      
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Title Bar */}
        <div className="bg-gray-100 px-4 py-1 border-b border-gray-200">
          <p className="text-xs text-gray-600 font-semibold text-center">
            For Admin & HR Officer
          </p>
        </div>

        
        <header className="flex justify-center items-center bg-white p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#714b67]">Time Off</h1>
        </header>

        
        <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
          
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <button className="bg-[#714b67] text-white px-4 py-2 rounded-md font-semibold hover:opacity-90 transition">
                NEW
              </button>
              <div className="flex border-b border-gray-200">
                <button
                  onClick={() => setActiveTab("Time Off")}
                  className={`px-6 py-3 font-semibold text-sm transition ${
                    activeTab === "Time Off"
                      ? "text-[#714b67] border-b-2 border-[#714b67] bg-[#714b67]/5"
                      : "text-gray-600 hover:text-[#714b67] hover:bg-gray-50"
                  }`}
                >
                  Time Off
                </button>
                <button
                  onClick={() => setActiveTab("Allocation")}
                  className={`px-6 py-3 font-semibold text-sm transition ${
                    activeTab === "Allocation"
                      ? "text-[#714b67] border-b-2 border-[#714b67] bg-[#714b67]/5"
                      : "text-gray-600 hover:text-[#714b67] hover:bg-gray-50"
                  }`}
                >
                  Allocation
                </button>
              </div>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Searchbar"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#714b67] w-64"
              />
            </div>
          </div>

          
          <div className="grid grid-cols-2 gap-6 mb-6">
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Paid time Off</p>
              <p className="text-2xl font-bold text-[#714b67]">24 Days Available</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <p className="text-sm font-semibold text-gray-700 mb-2">Sick time off</p>
              <p className="text-2xl font-bold text-[#714b67]">07 Days Available</p>
            </div>
          </div>

          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-b-2 border-gray-200">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                      Name
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                      Start Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                      End Date
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                      Time off Type
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {timeOffRequests.map((request, index) => (
                    <tr
                      key={request.id}
                      className={`border-b border-gray-200 ${
                        index % 2 === 0 ? "bg-white" : "bg-gray-50"
                      } hover:bg-gray-100 transition`}
                    >
                      <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                        {request.name}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                        {request.startDate}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                        {request.endDate}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                        {request.type}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-800">
                        <div className="flex items-center gap-2">
                          <div className="w-4 h-4 rounded-full bg-red-500" title="Reject"></div>
                          <div className="w-4 h-4 rounded-full bg-green-500" title="Approve"></div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


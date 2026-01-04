"use client";
import React, { useState } from "react";
import { Search, ChevronLeft, ChevronRight } from "lucide-react";
import Navigation from "../components/Navigation";

export default function AdminDashAttendPage() {
  const [selectedDate, setSelectedDate] = useState("Day");
  const [currentDate, setCurrentDate] = useState(new Date());

  // Sample attendance data
  const attendanceData = [
    { id: 1, employee: "Employee", checkIn: "10:00", checkOut: "19:00", workHours: "09:00", extraHours: "01:00" },
    { id: 2, employee: "Employee", checkIn: "10:00", checkOut: "19:00", workHours: "09:00", extraHours: "01:00" },
    { id: 3, employee: "Employee", checkIn: "10:00", checkOut: "19:00", workHours: "09:00", extraHours: "01:00" },
    { id: 4, employee: "Employee", checkIn: "10:00", checkOut: "19:00", workHours: "09:00", extraHours: "01:00" },
    { id: 5, employee: "Employee", checkIn: "10:00", checkOut: "19:00", workHours: "09:00", extraHours: "01:00" },
  ];

  const formatDate = (date) => {
    const options = { day: "numeric", month: "long", year: "numeric" };
    return date.toLocaleDateString("en-US", options);
  };

  const handlePreviousDate = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() - 1);
    setCurrentDate(newDate);
  };

  const handleNextDate = () => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + 1);
    setCurrentDate(newDate);
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Navigation Sidebar */}
      <Navigation />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Title Bar */}
        <div className="bg-gray-100 px-4 py-1 border-b border-gray-200">
          <p className="text-xs text-gray-600 font-semibold">
            Attendances List view For Admin/HR Officer/Payroll Officer
          </p>
        </div>

        
        <header className="flex justify-between items-center bg-white p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#714b67]">Attendance</h1>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Searchbar"
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-[#714b67] w-64"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handlePreviousDate}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition"
              >
                <ChevronLeft size={20} className="text-gray-600" />
              </button>
              <button
                onClick={handleNextDate}
                className="p-2 border border-gray-300 rounded-md hover:bg-gray-50 transition"
              >
                <ChevronRight size={20} className="text-gray-600" />
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition flex items-center gap-2 text-sm font-semibold text-gray-700">
                Date <span className="text-xs">▼</span>
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50 transition text-sm font-semibold text-gray-700">
                Day
              </button>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
          
          <div className="mb-4">
            <p className="text-lg font-semibold text-gray-700">{formatDate(currentDate)}</p>
          </div>

          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-50 border-b-2 border-gray-200">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                    Emp
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                    Check In
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                    Check Out
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 border-r border-gray-200">
                    Work Hours
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    Extra hours
                  </th>
                </tr>
              </thead>
              <tbody>
                {attendanceData.map((record, index) => (
                  <tr
                    key={record.id}
                    className={`border-b border-gray-200 ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    } hover:bg-gray-100 transition`}
                  >
                    <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                      {record.employee}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                      {record.checkIn}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                      {record.checkOut}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800 border-r border-gray-200">
                      {record.workHours}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800">{record.extraHours}</td>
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


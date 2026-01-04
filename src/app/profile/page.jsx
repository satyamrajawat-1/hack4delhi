"use client";
import React, { useState } from "react";
import { Pencil } from "lucide-react";
import Navigation from "../components/Navigation";

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("Private Info");
  const [isEditing, setIsEditing] = useState({
    name: false,
    about: false,
    jobLove: false,
    interests: false,
  });

  const tabs = ["Resume", "Private Info", "Salary Info", "Security"];

  const handleTabClick = (tab) => {
    setActiveTab(tab);
  };

  return (
    <div className="flex h-screen bg-white">
      
      <Navigation />

      
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="flex justify-center items-center bg-white p-4 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-[#714b67]">My Profile</h1>
        </header>

        
        <div className="flex-1 overflow-y-auto bg-[#f8f8f8] p-6">
          
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex gap-6">
              
              <div className="relative">
                <div className="w-32 h-32 rounded-full bg-pink-200 flex items-center justify-center relative">
                  <span className="text-4xl text-pink-600">👤</span>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#714b67] text-white flex items-center justify-center hover:opacity-90 transition">
                    <Pencil size={14} />
                  </button>
                </div>
              </div>

              
              <div className="flex-1 grid grid-cols-2 gap-6">
                
                <div className="flex flex-col gap-4">
                  <div>
                    {isEditing.name ? (
                      <input
                        type="text"
                        defaultValue="My Name"
                        className="text-2xl font-bold text-[#714b67] border-b-2 border-[#714b67] focus:outline-none w-full"
                        onBlur={() => setIsEditing({ ...isEditing, name: false })}
                        autoFocus
                      />
                    ) : (
                      <h2
                        className="text-2xl font-bold text-[#714b67] border-b-2 border-[#714b67] cursor-pointer"
                        onClick={() => setIsEditing({ ...isEditing, name: true })}
                      >
                        My Name
                      </h2>
                    )}
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Login ID</label>
                    <input
                      type="text"
                      defaultValue="user123"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Email</label>
                    <input
                      type="email"
                      defaultValue="user@example.com"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Mobile</label>
                    <input
                      type="tel"
                      defaultValue="+1234567890"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                </div>

                
                <div className="flex flex-col gap-4">
                  <div>
                    <label className="text-sm text-gray-600">Company</label>
                    <input
                      type="text"
                      defaultValue="WorkZen Inc."
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Department</label>
                    <input
                      type="text"
                      defaultValue="Engineering"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Manager</label>
                    <input
                      type="text"
                      defaultValue="John Doe"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600">Location</label>
                    <input
                      type="text"
                      defaultValue="New York, USA"
                      className="w-full border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          <div className="bg-white rounded-lg shadow-md">
            
            <div className="flex border-b border-gray-200">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabClick(tab)}
                  className={`px-6 py-3 font-semibold text-sm transition ${
                    activeTab === tab
                      ? "text-[#714b67] border-b-2 border-[#714b67] bg-[#714b67]/5"
                      : "text-gray-600 hover:text-[#714b67] hover:bg-gray-50"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            
            {activeTab === "Private Info" && (
              <div className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  
                  <div className="flex flex-col gap-4">
                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Date of Birth:
                      </label>
                      <input
                        type="date"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Residing Address:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Nationality:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Personal Email:
                      </label>
                      <input
                        type="email"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Gender:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Marital Status:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[140px]">
                        Date of Joining:
                      </label>
                      <input
                        type="date"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>
                  </div>

                  
                  <div className="flex flex-col gap-4 border-l-2 border-dashed border-gray-300 pl-6">
                    <h3 className="text-lg font-semibold text-[#714b67] mb-2">Bank Details</h3>
                    
                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        Account Number:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        Bank Name:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        IFSC Code:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        PAN No:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        UAN NO:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>

                    
                    <div className="flex items-center gap-4">
                      <label className="text-sm font-semibold text-gray-700 min-w-[120px]">
                        Emp Code:
                      </label>
                      <input
                        type="text"
                        className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            
            {activeTab === "Resume" && (
              <div className="p-6">
                <div className="grid grid-cols-2 gap-6">
                  
                  <div className="flex flex-col gap-6">
                    
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <h3 className="text-lg font-semibold text-[#714b67]">About</h3>
                        <button
                          onClick={() => setIsEditing({ ...isEditing, about: !isEditing.about })}
                          className="text-gray-500 hover:text-[#714b67] transition"
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                      {isEditing.about ? (
                        <textarea
                          defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
                          className="w-full border-2 border-[#714b67] rounded p-2 focus:outline-none resize-none"
                          rows={4}
                          onBlur={() => setIsEditing({ ...isEditing, about: false })}
                          autoFocus
                        />
                      ) : (
                        <p className="text-gray-700 leading-relaxed">
                          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                          Lorem Ipsum has been the industry's standard dummy text ever since the
                          1500s, when an unknown printer took a galley of type and scrambled it to
                          make a type specimen book.
                        </p>
                      )}
                    </div>

                    
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <h3 className="text-lg font-semibold text-[#714b67]">
                          What I love about my job
                        </h3>
                        <button
                          onClick={() =>
                            setIsEditing({ ...isEditing, jobLove: !isEditing.jobLove })
                          }
                          className="text-gray-500 hover:text-[#714b67] transition"
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                      {isEditing.jobLove ? (
                        <textarea
                          defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
                          className="w-full border-2 border-[#714b67] rounded p-2 focus:outline-none resize-none"
                          rows={4}
                          onBlur={() => setIsEditing({ ...isEditing, jobLove: false })}
                          autoFocus
                        />
                      ) : (
                        <p className="text-gray-700 leading-relaxed">
                          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                          Lorem Ipsum has been the industry's standard dummy text ever since the
                          1500s, when an unknown printer took a galley of type and scrambled it to
                          make a type specimen book.
                        </p>
                      )}
                    </div>

                   
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <h3 className="text-lg font-semibold text-[#714b67]">
                          My interests and hobbies
                        </h3>
                        <button
                          onClick={() =>
                            setIsEditing({ ...isEditing, interests: !isEditing.interests })
                          }
                          className="text-gray-500 hover:text-[#714b67] transition"
                        >
                          <Pencil size={16} />
                        </button>
                      </div>
                      {isEditing.interests ? (
                        <textarea
                          defaultValue="Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book."
                          className="w-full border-2 border-[#714b67] rounded p-2 focus:outline-none resize-none"
                          rows={4}
                          onBlur={() => setIsEditing({ ...isEditing, interests: false })}
                          autoFocus
                        />
                      ) : (
                        <p className="text-gray-700 leading-relaxed">
                          Lorem Ipsum is simply dummy text of the printing and typesetting industry.
                          Lorem Ipsum has been the industry's standard dummy text ever since the
                          1500s, when an unknown printer took a galley of type and scrambled it to
                          make a type specimen book.
                        </p>
                      )}
                    </div>
                  </div>

                  
                  <div className="flex flex-col gap-6">
                    
                    <div>
                      <h3 className="text-lg font-semibold text-[#714b67] mb-3">Skills</h3>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[200px] flex items-center justify-center bg-gray-50">
                        <p className="text-gray-400 text-sm">No skills added yet</p>
                      </div>
                      <button className="mt-3 text-[#714b67] hover:text-[#714b67]/80 font-semibold text-sm transition">
                        + Add Skills
                      </button>
                    </div>

                    
                    <div>
                      <h3 className="text-lg font-semibold text-[#714b67] mb-3">Certification</h3>
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 min-h-[200px] flex items-center justify-center bg-gray-50">
                        <p className="text-gray-400 text-sm">No certifications added yet</p>
                      </div>
                      <button className="mt-3 text-[#714b67] hover:text-[#714b67]/80 font-semibold text-sm transition">
                        + Add Certification
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            
            {activeTab === "Salary Info" && (
              <div className="p-6">
                
                <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                  <div className="grid grid-cols-2 gap-6">
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-semibold text-gray-700 min-w-[100px]">
                          Month Wage:
                        </label>
                        <input
                          type="number"
                          defaultValue="50000"
                          className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                        />
                        <span className="text-sm text-gray-600">/ Month</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-semibold text-gray-700 min-w-[100px]">
                          Yearly Wage:
                        </label>
                        <input
                          type="number"
                          defaultValue="600000"
                          className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                        />
                        <span className="text-sm text-gray-600">/ Yearly</span>
                      </div>
                    </div>

                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-semibold text-gray-700 min-w-[180px]">
                          No of working days in a week:
                        </label>
                        <input
                          type="number"
                          defaultValue="5"
                          className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                        />
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="text-sm font-semibold text-gray-700 min-w-[180px]">
                          Break Time:
                        </label>
                        <input
                          type="number"
                          defaultValue="1"
                          className="flex-1 border-b-2 border-gray-300 focus:border-[#714b67] focus:outline-none py-1 bg-transparent text-gray-800"
                        />
                        <span className="text-sm text-gray-600">/hrs</span>
                      </div>
                    </div>
                  </div>
                </div>

                
                <div className="grid grid-cols-2 gap-6">
                  
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold text-[#714b67] mb-4 pb-2 border-b-2 border-[#714b67]">
                      Salary Components
                    </h3>
                    <div className="space-y-4">
                      
                      <div className="bg-gradient-to-r from-blue-50 to-transparent p-4 rounded-lg border-l-4 border-blue-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Basic Salary</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              Define Basic salary from company cost compute it based on monthly
                              Wages
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            25000.00 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded">
                            50.00 %
                          </span>
                        </div>
                      </div>

                      
                      <div className="bg-gradient-to-r from-purple-50 to-transparent p-4 rounded-lg border-l-4 border-purple-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">House Rent Allowance</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              HRA provided to employees 50% of the basic salary
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            12500.00 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded">
                            50.00 %
                          </span>
                        </div>
                      </div>

                      
                      <div className="bg-gradient-to-r from-green-50 to-transparent p-4 rounded-lg border-l-4 border-green-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Standard Allowance</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              A standard allowance is a predetermined, fixed amount provided to
                              employee as part of their salary
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            4167.00 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-green-600 bg-green-100 px-3 py-1 rounded">
                            16.67 %
                          </span>
                        </div>
                      </div>

                      
                      <div className="bg-gradient-to-r from-yellow-50 to-transparent p-4 rounded-lg border-l-4 border-yellow-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Performance Bonus</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              Variable amount paid during payroll. The value defined by the company
                              and calculated as a % of the basic salary
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            2082.50 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-yellow-600 bg-yellow-100 px-3 py-1 rounded">
                            8.33 %
                          </span>
                        </div>
                      </div>

                      
                      <div className="bg-gradient-to-r from-indigo-50 to-transparent p-4 rounded-lg border-l-4 border-indigo-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Leave Travel Allowance</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              LTA is paid by the company to employees to cover their travel
                              expenses. and calculated as a % of the basic salary
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            2082.50 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-indigo-600 bg-indigo-100 px-3 py-1 rounded">
                            8.33 %
                          </span>
                        </div>
                      </div>

                      
                      <div className="bg-gradient-to-r from-pink-50 to-transparent p-4 rounded-lg border-l-4 border-pink-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Fixed Allowance</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              fixed allowance portion of wages is determined after calculating all
                              salary components
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            2918.00 ₹ / month
                          </span>
                          <span className="text-sm font-semibold text-pink-600 bg-pink-100 px-3 py-1 rounded">
                            11.67 %
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  
                  <div className="space-y-6">
                    
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold text-[#714b67] mb-4 pb-2 border-b-2 border-[#714b67]">
                        Provident Fund (PF) Contribution
                      </h3>
                      <div className="space-y-4">
                        
                        <div className="bg-gradient-to-r from-emerald-50 to-transparent p-4 rounded-lg border-l-4 border-emerald-400">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-800">Employee</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                PF is calculated based on the basic salary
                              </p>
                            </div>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm font-semibold text-[#714b67]">
                              3000.00 ₹ / month
                            </span>
                            <span className="text-sm font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded">
                              12.00 %
                            </span>
                          </div>
                        </div>

                        
                        <div className="bg-gradient-to-r from-teal-50 to-transparent p-4 rounded-lg border-l-4 border-teal-400">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-semibold text-gray-800">Employer</h4>
                              <p className="text-sm text-gray-600 mt-1">
                                PF is calculated based on the basic salary
                              </p>
                            </div>
                          </div>
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-sm font-semibold text-[#714b67]">
                              3000.00 ₹ / month
                            </span>
                            <span className="text-sm font-semibold text-teal-600 bg-teal-100 px-3 py-1 rounded">
                              12.00 %
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold text-[#714b67] mb-4 pb-2 border-b-2 border-[#714b67]">
                        Tax Deductions
                      </h3>
                      <div className="bg-gradient-to-r from-red-50 to-transparent p-4 rounded-lg border-l-4 border-red-400">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h4 className="font-semibold text-gray-800">Professional Tax</h4>
                            <p className="text-sm text-gray-600 mt-1">
                              Professional Tax deducted from the Gross salary
                            </p>
                          </div>
                        </div>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-sm font-semibold text-[#714b67]">
                            200.00 ₹ / month
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            
            {activeTab !== "Private Info" && activeTab !== "Resume" && activeTab !== "Salary Info" && (
              <div className="p-6">
                <p className="text-gray-500 text-center py-12">
                  {activeTab} content will be displayed here
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


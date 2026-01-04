"use client";
import React, { useState } from "react";
import { Pencil } from "lucide-react";
import Navigation from "../components/Navigation";

export default function AdminDashboardEmployeesPage() {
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
        
        <div className="bg-gray-100 px-4 py-1 border-b border-gray-200">
          <p className="text-xs text-gray-600 font-semibold">For Admin:</p>
        </div>

        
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

            
            {activeTab !== "Private Info" && (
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


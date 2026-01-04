"use client";
import React from "react";
import {
  Users,
  Clock,
  DollarSign,
  BarChart3,
  ArrowRight,
  Github,
  Shield,
  Calendar,
  FileText,
  TrendingUp,
  CheckCircle,
  Zap,
  Target,
  Layers,
} from "lucide-react";
import { useRouter } from "next/navigation";

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: Users,
      title: "User & Role Management",
      description: "Comprehensive user registration, role-based access control, and profile management for seamless HR operations.",
      color: "from-blue-500 to-blue-600",
      bgColor: "bg-blue-50",
      iconBg: "bg-blue-500",
    },
    {
      icon: Clock,
      title: "Attendance & Leave",
      description: "Track attendance, manage leave applications, and automate approval workflows for better workforce management.",
      color: "from-green-500 to-green-600",
      bgColor: "bg-green-50",
      iconBg: "bg-green-500",
    },
    {
      icon: DollarSign,
      title: "Payroll Management",
      description: "Automated salary calculations, payslip generation, and comprehensive payroll reports for accurate financial management.",
      color: "from-yellow-500 to-orange-500",
      bgColor: "bg-yellow-50",
      iconBg: "bg-yellow-500",
    },
    {
      icon: BarChart3,
      title: "Dashboard & Analytics",
      description: "Real-time insights, attendance metrics, and HR analytics to make data-driven workforce decisions.",
      color: "from-purple-500 to-pink-500",
      bgColor: "bg-purple-50",
      iconBg: "bg-purple-500",
    },
  ];

  const benefits = [
    {
      icon: Zap,
      title: "Real-World ERP Workflows",
      description: "Learn how enterprise systems integrate multiple modules and understand business logic complexity.",
      color: "text-yellow-600",
    },
    {
      icon: Layers,
      title: "Module Integration",
      description: "Experience how different modules communicate—from employee data to payroll calculations.",
      color: "text-blue-600",
    },
    {
      icon: Target,
      title: "Business Logic Practice",
      description: "Solve real business problems, understand workflows, and build solutions organizations need.",
      color: "text-green-600",
    },
  ];

  return (
    <div className="min-h-screen bg-white">
      
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-[#714b67] to-purple-600 rounded-lg flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-[#714b67] to-purple-600 bg-clip-text text-transparent">
              WorkZen
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6">
            <a
              href="#about"
              className="text-gray-700 hover:text-[#714b67] transition font-medium"
            >
              About
            </a>
            <a
              href="#features"
              className="text-gray-700 hover:text-[#714b67] transition font-medium"
            >
              Features
            </a>
            <a
              href="#why"
              className="text-gray-700 hover:text-[#714b67] transition font-medium"
            >
              Why It Matters
            </a>
            <button
              onClick={() => router.push("/auth")}
              className="bg-gradient-to-r from-[#714b67] to-purple-600 text-white px-6 py-2 rounded-md font-semibold hover:shadow-lg transition-all transform hover:scale-105"
            >
              Get Started
            </button>
          </nav>
        </div>
      </header>

      
      <section className="relative overflow-hidden bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20 md:py-32">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-block mb-6">
              <span className="bg-gradient-to-r from-[#714b67] to-purple-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                 Hackathon Project
              </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-gray-900 mb-6 leading-tight">
              WorkZen
              <span className="block bg-gradient-to-r from-[#714b67] via-purple-600 to-pink-600 bg-clip-text text-transparent mt-2">
                Simplifying HR Operations for Smarter Workplaces
              </span>
            </h1>
            <p className="text-xl text-gray-700 mb-10 leading-relaxed max-w-3xl mx-auto">
              A comprehensive Human Resource Management System designed to modernize how
              organizations manage people, processes, and payroll through a unified, user-friendly
              platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => router.push("/auth")}
                className="bg-gradient-to-r from-[#714b67] to-purple-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105 flex items-center justify-center gap-2 shadow-lg"
              >
                Participate Now
                <ArrowRight size={20} />
              </button>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white border-2 border-[#714b67] text-[#714b67] px-8 py-4 rounded-lg font-semibold text-lg hover:bg-[#714b67] hover:text-white transition-all flex items-center justify-center gap-2 shadow-md"
              >
                <Github size={20} />
                View Project Repo
              </a>
            </div>
            
            <div className="flex justify-center gap-8 mt-12 opacity-20">
              <div className="w-20 h-20 bg-blue-400 rounded-full"></div>
              <div className="w-24 h-24 bg-purple-400 rounded-full"></div>
              <div className="w-20 h-20 bg-pink-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      
      <section id="about" className="bg-gradient-to-b from-white to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-[#714b67] to-purple-600 rounded-lg flex items-center justify-center">
                  <Target className="text-white" size={24} />
                </div>
                <h2 className="text-4xl font-bold text-gray-900">Vision & Mission</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                WorkZen aims to modernize and simplify how organizations manage people, processes,
                and payroll through a comprehensive, all-in-one Human Resource Management System.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                By focusing on robust, scalable, and thoughtfully engineered solutions, WorkZen
                empowers startups, institutions, and SMEs to make informed, data-driven workforce
                decisions while reducing manual dependency and improving transparency.
              </p>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl p-8 shadow-xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl mb-2">👥</div>
                    <div className="font-bold text-gray-900">Employee Management</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl mb-2">📊</div>
                    <div className="font-bold text-gray-900">Analytics & Reports</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl mb-2">💰</div>
                    <div className="font-bold text-gray-900">Payroll Processing</div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-md text-center">
                    <div className="text-3xl mb-2">✅</div>
                    <div className="font-bold text-gray-900">Leave Management</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-gradient-to-r from-[#714b67] to-purple-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-block mb-6">
              <CheckCircle className="text-white w-16 h-16 mx-auto mb-4" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">The Challenge</h2>
            <p className="text-xl text-white/90 leading-relaxed">
              Develop a working HRMS system integrating employee management, attendance tracking,
              payroll processing, and analytics modules to streamline HR operations.
            </p>
          </div>
        </div>
      </section>

      
      <section id="features" className="bg-gradient-to-b from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Key Modules
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Comprehensive features designed to simplify HR management and streamline operations
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              const borderColors = [
                "hover:border-blue-500",
                "hover:border-green-500",
                "hover:border-yellow-500",
                "hover:border-purple-500",
              ];
              return (
                <div
                  key={index}
                  className={`${feature.bgColor} rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent ${borderColors[index]}`}
                >
                  <div
                    className={`w-16 h-16 ${feature.iconBg} rounded-xl flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <Icon className="text-white" size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{feature.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section id="why" className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Why This Hackathon Matters
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Real-world learning opportunities that go beyond traditional coding
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105"
                >
                  <div
                    className={`w-14 h-14 ${benefit.color} bg-opacity-10 rounded-xl flex items-center justify-center mb-6`}
                  >
                    <Icon className={benefit.color} size={28} />
                  </div>
                  <h3 className={`text-2xl font-bold ${benefit.color} mb-4`}>
                    {benefit.title}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              All Your HR Needs in One Place
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Shield className="text-blue-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Secure Role-Based Access
                  </h3>
                  <p className="text-gray-600">
                    Protect sensitive employee information with role-based permissions for Admin,
                    HR Officer, Payroll Officer, and Employees.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Calendar className="text-green-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Leave Management</h3>
                  <p className="text-gray-600">
                    Streamlined leave application, approval workflows, and automatic allocation
                    tracking for better time-off management.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="text-yellow-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Automated Payslips</h3>
                  <p className="text-gray-600">
                    Generate payslips automatically with detailed breakdowns of salary, deductions,
                    and net pay calculations.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <TrendingUp className="text-purple-600" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Real-Time Analytics</h3>
                  <p className="text-gray-600">
                    Make data-driven decisions with comprehensive dashboards and HR metrics
                    visualization.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-3xl p-8 shadow-2xl">
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-white">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 rounded-lg p-4 text-center backdrop-blur-sm">
                    <div className="text-4xl font-bold mb-2">100%</div>
                    <div className="text-sm">Automated</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center backdrop-blur-sm">
                    <div className="text-4xl font-bold mb-2">24/7</div>
                    <div className="text-sm">Available</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center backdrop-blur-sm">
                    <div className="text-4xl font-bold mb-2">∞</div>
                    <div className="text-sm">Scalable</div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-4 text-center backdrop-blur-sm">
                    <div className="text-4xl font-bold mb-2">🚀</div>
                    <div className="text-sm">Fast</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      
      <section className="bg-gradient-to-r from-[#714b67] via-purple-600 to-pink-600 py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-pattern opacity-10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Build the Future of HR?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Join the hackathon and contribute to modernizing HR management systems
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => router.push("/auth")}
              className="bg-white text-[#714b67] px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all transform hover:scale-105 shadow-lg"
            >
              Join Hackathon
            </button>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-[#714b67] transition-all flex items-center justify-center gap-2"
            >
              <Github size={20} />
              View Project Repo
            </a>
          </div>
        </div>
      </section>

      
      <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#714b67] to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">W</span>
                </div>
                <span className="text-xl font-bold text-white">WorkZen</span>
              </div>
              <p className="text-gray-400">
                Simplifying HR operations for smarter workplaces through modern technology.
              </p>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a href="#about" className="hover:text-white transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-white transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#why" className="hover:text-white transition">
                    Why It Matters
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-bold mb-4">Project</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition flex items-center gap-2"
                  >
                    <Github size={16} />
                    GitHub Repository
                  </a>
                </li>
                <li>
                  <a
                    href="#"
                    className="hover:text-white transition"
                    onClick={(e) => {
                      e.preventDefault();
                      router.push("/auth");
                    }}
                  >
                    Get Started
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center">
            <p className="text-sm">
              © {new Date().getFullYear()} WorkZen. All rights reserved. Built for Hackathon.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}


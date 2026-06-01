"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import {
  HiOutlineUsers,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
  HiOutlineClock,
  HiOutlineEye,
  HiOutlineDownload,
  HiOutlineFolder,
  HiOutlineChartBar,
  HiOutlineDocumentText,
  HiOutlineMail,
  HiOutlineCalendar,
  HiOutlineCurrencyDollar,
  HiOutlineUser,
  HiOutlineOfficeBuilding,
  HiOutlineLocationMarker,
  HiOutlineDocument,
  HiOutlineLogout,
} from "react-icons/hi";
import { useSearchParams } from "next/navigation";
import PDFPreview from "@/components/PDFPreview";

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const tab = searchParams.get("tab") || "dashboard";

  const [stats, setStats] = useState(null);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginPassword, setLoginPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const API_URL =
    process.env.NEXT_PUBLIC_ADMIN_API_URL || "http://localhost:5000/api/admin";

  // Check if user is logged in on mount
  useEffect(() => {
    console.log("🔍 DashboardPage mounted");
    const token = localStorage.getItem("adminToken");
    console.log(
      "📝 Token in storage on mount:",
      token ? token.substring(0, 30) + "..." : "NONE",
    );
    console.log("📝 Token type:", token ? "exists" : "missing");

    if (token) {
      console.log("⚠️  Found existing token, marking as logged in");
      setIsLoggedIn(true);
      fetchData();
    } else {
      console.log("✅ No token found, showing login screen");
      setLoading(false);
    }
  }, []);

  // Fetch data when filter changes
  useEffect(() => {
    if (isLoggedIn) {
      fetchData();
    }
  }, [filterStatus]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoggingIn(true);
    try {
      console.log("🔐 Attempting login with password...");
      const response = await axios.post(`${API_URL}/login`, {
        password: loginPassword,
      });

      console.log("📝 Login response:", response.data);
      const token = response.data.token;
      console.log("📝 Token received:", token?.substring(0, 30) + "...");
      console.log("📝 Token length:", token?.length);

      localStorage.setItem("adminToken", token);
      console.log("✅ Token stored in localStorage");

      setIsLoggedIn(true);
      setLoginPassword("");
      toast.success("Login successful!");
      fetchData();
    } catch (error) {
      console.error("❌ Login error:", error);
      toast.error(
        error?.response?.data?.error || "Login failed. Please try again.",
      );
    } finally {
      setLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    setIsLoggedIn(false);
    setStats(null);
    setApplications([]);
    setSelectedApp(null);
    toast.success("Logged out successfully");
  };

  const fetchData = async () => {
    try {
      const token = localStorage.getItem("adminToken");
      if (!token) {
        console.warn("⚠️  No token in localStorage");
        setIsLoggedIn(false);
        return;
      }

      console.log("📝 Token from storage:", token?.substring(0, 30) + "...");
      console.log("📝 Token length:", token?.length);

      const headers = { Authorization: `Bearer ${token}` };
      console.log(
        "📝 Sending auth header:",
        `Bearer ${token?.substring(0, 30)}...`,
      );

      const [statsRes, appRes] = await Promise.all([
        axios.get(`${API_URL}/stats`, { headers }),
        axios.get(
          `${API_URL}/applications?status=${filterStatus !== "all" ? filterStatus : ""}`,
          { headers },
        ),
      ]);

      console.log("✅ Data fetched successfully");
      setStats(statsRes.data);
      setApplications(appRes.data.applications);
    } catch (error) {
      console.error("❌ Fetch error:", error.response?.data || error.message);
      if (error?.response?.status === 401) {
        localStorage.removeItem("adminToken");
        setIsLoggedIn(false);
        toast.error("Session expired. Please login again.");
      } else {
        toast.error("Failed to fetch dashboard data");
      }
    } finally {
      setLoading(false);
    }
  };

  const openDetail = async (id) => {
    setDetailLoading(true);
    try {
      const token = localStorage.getItem("adminToken");
      const res = await axios.get(`${API_URL}/applications/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      console.log("Application data:", res.data);
      setSelectedApp(res.data);
    } catch (error) {
      console.error("Error loading details:", error);
      if (error?.response?.status === 401) {
        handleLogout();
      } else {
        toast.error("Failed to load application details");
      }
    } finally {
      setDetailLoading(false);
    }
  };

  const handleReview = async (id, status, reviewNotes = "") => {
    const token = localStorage.getItem("adminToken");
    try {
      await axios.patch(
        `${API_URL}/applications/${id}/review`,
        { status, reviewNotes },
        { headers: { Authorization: `Bearer ${token}` } },
      );

      toast.success(
        `Application ${status === "approved" ? "approved" : "rejected"}! Email notification sent.`,
      );

      setSelectedApp(null);
      fetchData();
    } catch (err) {
      toast.error(
        err?.response?.data?.error || `Failed to ${status}. Try again.`,
      );
    }
  };

  const handleDownload = async (url, fileName) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(downloadUrl);
      toast.success("Download started");
    } catch (error) {
      toast.error("Failed to download file");
    }
  };

  const openPreview = (file) => {
    console.log("Opening preview for file:", file); // Debug log
    setPreviewFile(file);
  };

  const badgeClass = (status) => {
    if (status === "approved")
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    if (status === "rejected")
      return "bg-rose-50 text-rose-700 border-rose-200";
    if (status === "under-review")
      return "bg-amber-50 text-amber-700 border-amber-200";
    return "bg-slate-50 text-slate-700 border-slate-200";
  };

  const statusIcon = (status) => {
    if (status === "approved")
      return <HiOutlineCheckCircle className="w-4 h-4" />;
    if (status === "rejected") return <HiOutlineXCircle className="w-4 h-4" />;
    return <HiOutlineClock className="w-4 h-4" />;
  };

  const filteredApplications = applications.filter(
    (app) =>
      `${app.firstName} ${app.lastName}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.phoneNumber.includes(searchTerm),
  );

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-2">
                ZaLoan Admin
              </h1>
              <p className="text-slate-600">Dashboard Login</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Admin Password
                </label>
                <input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  required
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  disabled={loggingIn}
                />
              </div>

              <button
                type="submit"
                disabled={loggingIn}
                className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loggingIn ? "Logging in..." : "Login"}
              </button>
            </form>

            <p className="text-center text-sm text-slate-600 mt-4">
              Enter your admin password to access the dashboard
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-slate-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  // Render content based on tab
  const renderContent = () => {
    // Dashboard View
    if (tab === "dashboard" || tab === "") {
      return (
        <div>
          {/* Welcome Header with Logout */}
          <div className="mb-8 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                Welcome back, Admin
              </h2>
              <p className="text-slate-600 mt-1">
                Here's what's happening with your loan applications today.
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 transition-colors"
            >
              <HiOutlineLogout className="w-5 h-5" />
              Logout
            </button>
          </div>

          {/* Stats Cards */}
          {stats && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {[
                {
                  label: "Total Applications",
                  value: stats.totalApplications,
                  icon: HiOutlineUsers,
                  color: "from-indigo-600 to-indigo-400",
                  bgColor: "bg-indigo-50",
                  trend: "+12%",
                },
                {
                  label: "Under Review",
                  value: stats.underReview,
                  icon: HiOutlineClock,
                  color: "from-amber-600 to-amber-400",
                  bgColor: "bg-amber-50",
                  trend: "+5%",
                },
                {
                  label: "Approved",
                  value: stats.approved,
                  icon: HiOutlineCheckCircle,
                  color: "from-emerald-600 to-emerald-400",
                  bgColor: "bg-emerald-50",
                  trend: "+18%",
                },
                {
                  label: "Approval Rate",
                  value: `${stats.approvalRate}%`,
                  icon: HiOutlineChartBar,
                  color: "from-purple-600 to-purple-400",
                  bgColor: "bg-purple-50",
                  trend: stats.approvalRate > 50 ? "+8%" : "-2%",
                },
              ].map((s, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-all duration-200 group"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`${s.bgColor} p-3 rounded-xl group-hover:scale-110 transition-transform`}
                    >
                      <s.icon
                        className={`w-6 h-6 text-${s.color.split("-")[1]}-600`}
                      />
                    </div>
                    <span className="text-3xl font-bold text-slate-900">
                      {s.value}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p className="text-slate-600 text-sm">{s.label}</p>
                    <span className="text-xs text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      {s.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Recent Applications */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">
                  Recent Applications
                </h3>
                <p className="text-sm text-slate-500 mt-1">
                  Latest 5 loan applications
                </p>
              </div>
              <a
                href="/dashboard?tab=applications"
                className="text-indigo-600 hover:text-indigo-700 text-sm font-medium"
              >
                View all →
              </a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Applicant
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Amount
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Purpose
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Status
                    </th>
                    <th className="text-left py-3 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {applications.slice(0, 5).map((app) => (
                    <tr
                      key={app._id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-3 px-6">
                        <div className="font-medium text-slate-900">
                          {app.firstName} {app.lastName}
                        </div>
                        <div className="text-xs text-slate-500">
                          {app.email}
                        </div>
                      </td>
                      <td className="py-3 px-6 font-semibold text-slate-900">
                        ₦{Number(app.loanAmount).toLocaleString()}
                      </td>
                      <td className="py-3 px-6 text-sm text-slate-600 capitalize">
                        {app.loanPurpose}
                      </td>
                      <td className="py-3 px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${badgeClass(app.status)}`}
                        >
                          {statusIcon(app.status)}
                          {app.status || "pending"}
                        </span>
                      </td>
                      <td className="py-3 px-6">
                        <button
                          onClick={() => openDetail(app._id)}
                          className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                        >
                          <HiOutlineEye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    // Applications View
    if (tab === "applications") {
      return (
        <div>
          {/* Header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Loan Applications
            </h2>
            <p className="text-slate-600 mt-1">
              Manage and review all loan applications
            </p>
          </div>

          {/* Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex gap-2 flex-wrap">
              {["all", "under-review", "approved", "rejected"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                    filterStatus === status
                      ? "bg-indigo-600 text-white shadow-md"
                      : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {status === "all"
                    ? "All"
                    : status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Search applications..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent w-full sm:w-64"
              />
              <svg
                className="absolute left-3 top-2.5 w-4 h-4 text-slate-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
          </div>

          {/* Applications Table */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Applicant
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Contact
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Loan Amount
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Purpose
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Status
                    </th>
                    <th className="text-left py-4 px-6 text-xs font-semibold text-slate-600 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredApplications.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="py-12 text-center text-slate-400"
                      >
                        No applications found
                      </td>
                    </tr>
                  )}
                  {filteredApplications.map((app) => (
                    <tr
                      key={app._id}
                      className="hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="font-medium text-slate-900">
                          {app.firstName} {app.lastName}
                        </div>
                        <div className="text-xs text-slate-500 mt-1">
                          ID: {app._id.slice(-8)}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-sm text-slate-600">
                          {app.email}
                        </div>
                        <div className="text-xs text-slate-400 mt-1">
                          {app.phoneNumber}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-semibold text-slate-900">
                          ₦{Number(app.loanAmount).toLocaleString()}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <span className="text-sm text-slate-600 capitalize">
                          {app.loanPurpose}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <span
                          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${badgeClass(app.status)}`}
                        >
                          {statusIcon(app.status)}
                          {app.status || "pending"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          <button
                            onClick={() => openDetail(app._id)}
                            className="p-2 text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="View Details"
                          >
                            <HiOutlineEye className="w-4 h-4" />
                          </button>
                          {app.status === "under-review" && (
                            <>
                              <button
                                onClick={() =>
                                  handleReview(app._id, "approved")
                                }
                                className="p-2 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                                title="Approve"
                              >
                                <HiOutlineCheckCircle className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => {
                                  const notes = prompt(
                                    "Enter rejection reason (optional):",
                                  );
                                  handleReview(
                                    app._id,
                                    "rejected",
                                    notes || "",
                                  );
                                }}
                                className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors"
                                title="Reject"
                              >
                                <HiOutlineXCircle className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    // Analytics View
    if (tab === "stats") {
      return (
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Analytics & Reports
            </h2>
            <p className="text-slate-600 mt-1">
              Comprehensive overview of loan application metrics
            </p>
          </div>

          {stats && (
            <>
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-indigo-50 rounded-xl">
                      <HiOutlineChartBar className="w-6 h-6 text-indigo-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      Approval Rate
                    </h3>
                  </div>
                  <div className="relative pt-1">
                    <div className="flex mb-2 items-center justify-between">
                      <div>
                        <span className="text-xs font-semibold inline-block py-1 px-2 uppercase rounded-full text-indigo-600 bg-indigo-200">
                          Progress
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="text-xs font-semibold inline-block text-indigo-600">
                          {stats.approvalRate}%
                        </span>
                      </div>
                    </div>
                    <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-indigo-200">
                      <div
                        style={{ width: `${stats.approvalRate}%` }}
                        className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-indigo-600"
                      ></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
                    <div>
                      <p className="text-xs text-slate-500">Total Approved</p>
                      <p className="text-xl font-bold text-slate-900">
                        {stats.approved}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">Total Rejected</p>
                      <p className="text-xl font-bold text-slate-900">
                        {stats.rejected}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-emerald-50 rounded-xl">
                      <HiOutlineCurrencyDollar className="w-6 h-6 text-emerald-600" />
                    </div>
                    <h3 className="font-semibold text-slate-900">
                      Loan Distribution
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-600">
                          Approved Loans
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {stats.approved > 0
                            ? Math.round(
                                (stats.approved / stats.totalApplications) *
                                  100,
                              )
                            : 0}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-emerald-600 h-2 rounded-full"
                          style={{
                            width: `${stats.approved > 0 ? (stats.approved / stats.totalApplications) * 100 : 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-600">
                          Rejected Loans
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {stats.rejected > 0
                            ? Math.round(
                                (stats.rejected / stats.totalApplications) *
                                  100,
                              )
                            : 0}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-rose-600 h-2 rounded-full"
                          style={{
                            width: `${stats.rejected > 0 ? (stats.rejected / stats.totalApplications) * 100 : 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-slate-600">
                          Under Review
                        </span>
                        <span className="text-sm font-semibold text-slate-900">
                          {stats.underReview > 0
                            ? Math.round(
                                (stats.underReview / stats.totalApplications) *
                                  100,
                              )
                            : 0}
                          %
                        </span>
                      </div>
                      <div className="w-full bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-amber-600 h-2 rounded-full"
                          style={{
                            width: `${stats.underReview > 0 ? (stats.underReview / stats.totalApplications) * 100 : 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl p-6 text-white">
                  <HiOutlineUsers className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-80">Total Applications</p>
                  <p className="text-3xl font-bold mt-1">
                    {stats.totalApplications}
                  </p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-2xl p-6 text-white">
                  <HiOutlineCheckCircle className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-80">Success Rate</p>
                  <p className="text-3xl font-bold mt-1">
                    {stats.approvalRate}%
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
                  <HiOutlineClock className="w-8 h-8 mb-3 opacity-80" />
                  <p className="text-sm opacity-80">Pending Review</p>
                  <p className="text-3xl font-bold mt-1">{stats.underReview}</p>
                </div>
              </div>
            </>
          )}
        </div>
      );
    }

    // Settings View
    if (tab === "settings") {
      return (
        <div>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-slate-900">Settings</h2>
            <p className="text-slate-600 mt-1">
              Manage your dashboard preferences
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Notification Settings
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-700">
                      Email notifications for new applications
                    </span>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-700">
                      Receive daily summary reports
                    </span>
                    <input type="checkbox" className="toggle" />
                  </label>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200">
                <h3 className="text-lg font-semibold text-slate-900 mb-4">
                  Display Preferences
                </h3>
                <div className="space-y-3">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-700">Show compact view</span>
                    <input type="checkbox" className="toggle" />
                  </label>
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-slate-700">
                      Auto-refresh dashboard
                    </span>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <>
      {renderContent()}

      {/* Application Detail Modal - Always rendered at the bottom */}
      {selectedApp && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => {
            setSelectedApp(null);
            setPreviewFile(null);
          }}
        >
          <div
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Application Details
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  ID: {selectedApp._id}
                </p>
              </div>
              <button
                onClick={() => {
                  setSelectedApp(null);
                  setPreviewFile(null);
                }}
                className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <svg
                  className="w-5 h-5 text-slate-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6">
              {detailLoading ? (
                <div className="py-20 text-center text-slate-400">
                  Loading...
                </div>
              ) : (
                <>
                  {/* Status Banner */}
                  <div
                    className={`mb-6 p-4 rounded-xl ${
                      selectedApp.status === "approved"
                        ? "bg-emerald-50 border border-emerald-200"
                        : selectedApp.status === "rejected"
                          ? "bg-rose-50 border border-rose-200"
                          : "bg-amber-50 border border-amber-200"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      {statusIcon(selectedApp.status)}
                      <span className="font-medium">
                        Status: {selectedApp.status?.toUpperCase() || "PENDING"}
                      </span>
                    </div>
                    {selectedApp.reviewNotes && (
                      <p className="text-sm mt-2 text-slate-700">
                        {selectedApp.reviewNotes}
                      </p>
                    )}
                  </div>

                  {/* Personal Information */}
                  <Section title="Personal Information" icon={HiOutlineUser}>
                    <Field
                      label="Full Name"
                      value={`${selectedApp.firstName} ${selectedApp.lastName}`}
                    />
                    <Field label="Email" value={selectedApp.email} />
                    <Field label="Phone" value={selectedApp.phoneNumber} />
                    <Field label="BVN" value={selectedApp.bvn} />
                    <Field label="NIN" value={selectedApp.nin} />
                    {selectedApp.address && (
                      <Field
                        label="Address"
                        value={`${selectedApp.address.street}, ${selectedApp.address.city}, ${selectedApp.address.state}`}
                      />
                    )}
                  </Section>

                  {/* Employment */}
                  {selectedApp.employment && (
                    <Section
                      title="Employment Details"
                      icon={HiOutlineOfficeBuilding}
                    >
                      <Field
                        label="Employment Status"
                        value={selectedApp.employment.status}
                        capitalize
                      />
                      <Field
                        label="Company"
                        value={selectedApp.employment.companyName}
                      />
                      <Field
                        label="Job Title"
                        value={selectedApp.employment.jobTitle}
                      />
                      <Field
                        label="Monthly Income"
                        value={`₦${Number(
                          selectedApp.employment.monthlyIncome || 0,
                        ).toLocaleString()}`}
                      />
                      <Field
                        label="Employment Duration"
                        value={selectedApp.employment.employmentDuration}
                      />
                    </Section>
                  )}

                  {/* Loan Details */}
                  <Section
                    title="Loan Information"
                    icon={HiOutlineCurrencyDollar}
                  >
                    <Field
                      label="Amount Requested"
                      value={`₦${Number(
                        selectedApp.loanAmount,
                      ).toLocaleString()}`}
                    />
                    <Field
                      label="Purpose"
                      value={selectedApp.loanPurpose}
                      capitalize
                    />
                    <Field
                      label="Duration"
                      value={`${selectedApp.loanDuration} months`}
                    />
                    <Field
                      label="Submitted"
                      value={
                        selectedApp.submittedAt
                          ? new Date(selectedApp.submittedAt).toLocaleString()
                          : "—"
                      }
                    />
                  </Section>

                  {/* Documents - Fix the path here */}
                  <Section title="Documents" icon={HiOutlineDocument}>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <DocumentCard
                        label="ID Document"
                        file={selectedApp.documents?.idCard}
                        onPreview={openPreview}
                        onDownload={handleDownload}
                      />
                      <DocumentCard
                        label="Proof of Address"
                        file={selectedApp.documents?.proofOfAddress}
                        onPreview={openPreview}
                        onDownload={handleDownload}
                      />
                      <DocumentCard
                        label="Bank Statement"
                        file={selectedApp.documents?.bankStatements}
                        onPreview={openPreview}
                        onDownload={handleDownload}
                      />
                    </div>
                  </Section>

                  {/* Actions */}
                  {selectedApp.status === "under-review" && (
                    <div className="flex gap-3 mt-6 pt-6 border-t border-slate-200">
                      <button
                        className="flex-1 bg-emerald-600 text-white py-3 rounded-xl font-medium hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2"
                        onClick={() =>
                          handleReview(selectedApp._id, "approved")
                        }
                      >
                        <HiOutlineCheckCircle className="w-5 h-5" />
                        Approve Application
                      </button>
                      <button
                        className="flex-1 bg-rose-600 text-white py-3 rounded-xl font-medium hover:bg-rose-700 transition-colors flex items-center justify-center gap-2"
                        onClick={() => {
                          const notes = prompt(
                            "Enter rejection reason (optional):",
                          );
                          handleReview(
                            selectedApp._id,
                            "rejected",
                            notes || "",
                          );
                        }}
                      >
                        <HiOutlineXCircle className="w-5 h-5" />
                        Reject Application
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* File Preview Modal */}
      {previewFile && (
        <div
          className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4"
          onClick={() => setPreviewFile(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] bg-white rounded-2xl overflow-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPreviewFile(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white rounded-lg hover:bg-black/70 transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {previewFile.type === "application/pdf" ? (
              <PDFPreview file={previewFile} />
            ) : (
              <img
                src={previewFile.url}
                alt="Preview"
                className="max-w-full max-h-[90vh] object-contain"
              />
            )}
          </div>
        </div>
      )}
    </>
  );
}

// Helper Components (keep these as they are)
function Section({ title, icon: Icon, children }) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-2 mb-4">
        <Icon className="w-5 h-5 text-indigo-600" />
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
      </div>
      <div className="grid grid-cols-2 gap-4">{children}</div>
    </div>
  );
}

function Field({
  label,
  value,
  capitalize,
}: {
  label: any;
  value: any;
  capitalize?: any;
}) {
  return (
    <div className="bg-slate-50 rounded-xl p-4">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p
        className={`text-sm text-slate-900 font-medium ${
          capitalize ? "capitalize" : ""
        }`}
      >
        {value || "—"}
      </p>
    </div>
  );
}

function DocumentCard({ label, file, onPreview, onDownload }) {
  // Check if file exists and has a URL
  if (!file || !file.url) {
    return (
      <div className="border border-dashed border-slate-200 rounded-xl p-4 text-center bg-slate-50">
        <p className="text-xs text-slate-400 mb-1">{label}</p>
        <p className="text-sm text-slate-300">Not uploaded</p>
      </div>
    );
  }

  const isPdf =
    file.type === "application/pdf" ||
    file.url.toLowerCase().includes(".pdf") ||
    file.originalName?.toLowerCase().endsWith(".pdf");

  return (
    <div className="border border-slate-200 rounded-xl p-4 hover:shadow-md transition-shadow">
      <p className="text-xs text-slate-500 mb-2">{label}</p>
      <div className="flex items-center gap-2 mb-3">
        {isPdf ? (
          <div className="w-12 h-12 bg-rose-100 rounded-lg flex items-center justify-center">
            <HiOutlineDocumentText className="w-6 h-6 text-rose-600" />
          </div>
        ) : (
          <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center overflow-hidden">
            <img
              src={file.url}
              alt={label}
              className="w-full h-full object-cover"
              onError={(e) => {
                const img = e.target as HTMLImageElement;
                img.onerror = null;
                img.src =
                  'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"%3E%3Crect x="2" y="3" width="20" height="14" rx="2" ry="2"%3E%3C/rect%3E%3Cline x1="8" y1="21" x2="16" y2="21"%3E%3C/line%3E%3Cline x1="12" y1="17" x2="12" y2="21"%3E%3C/line%3E%3C/svg%3E';
              }}
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">
            {file.originalName || (isPdf ? "Document.pdf" : "Image.jpg")}
          </p>
          {file.size && (
            <p className="text-xs text-slate-500">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          )}
        </div>
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => onPreview(file)} // Pass the entire file object
          className="flex-1 px-3 py-2 text-xs font-medium text-indigo-600 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors flex items-center justify-center gap-1"
        >
          <HiOutlineEye className="w-3 h-3" />
          Preview
        </button>
        <button
          onClick={() =>
            onDownload(file.url, file.originalName || `${label}.pdf`)
          }
          className="flex-1 px-3 py-2 text-xs font-medium text-slate-600 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors flex items-center justify-center gap-1"
        >
          <HiOutlineDownload className="w-3 h-3" />
          Download
        </button>
      </div>
    </div>
  );
}

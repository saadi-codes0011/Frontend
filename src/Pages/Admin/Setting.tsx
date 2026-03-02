import React, { useState } from "react";
import { User, Building2, Lock } from "lucide-react";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "institute", label: "Institute Info", icon: Building2 },
  { id: "security", label: "Security", icon: Lock },
];

export default function ProfileSettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Profile & Settings
          </h1>
          <p className="text-slate-500 mt-1">
            Manage your account and institute settings
          </p>
        </div>

        <div className="bg-white rounded-[24px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="flex flex-col md:flex-row">

            {/* Sidebar Tabs */}
            <div className="md:w-64 border-b md:border-b-0 md:border-r border-slate-100 bg-white">
              <div className="flex md:flex-col p-3 gap-2 overflow-x-auto md:overflow-visible">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;

                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all whitespace-nowrap
                        ${
                          isActive
                            ? "bg-blue-50 text-blue-600"
                            : "text-slate-600 hover:bg-slate-50"
                        }`}
                    >
                      <Icon size={18} />
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 p-6 md:p-10">

              {/* PROFILE SECTION */}
              {activeTab === "profile" && (
                <div className="space-y-6 max-w-xl">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Profile Information
                  </h2>

                  {/* Profile Picture */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Profile Picture
                    </label>
                    <div className="w-24 h-24 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                      Upload
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Admin Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="admin@email.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <button className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                    Save Changes
                  </button>
                </div>
              )}

              {/* INSTITUTE SECTION */}
              {activeTab === "institute" && (
                <div className="space-y-6 max-w-xl">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Institute Information
                  </h2>

                  {/* Logo */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Institute Logo
                    </label>
                    <div className="w-24 h-24 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 border border-slate-200">
                      Upload
                    </div>
                  </div>

                  {/* Coaching Name */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Coaching Name
                    </label>
                    <input
                      type="text"
                      placeholder="Tech Academy"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Address
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Institute address here..."
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <button className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                    Save Changes
                  </button>
                </div>
              )}

              {/* SECURITY SECTION */}
              {activeTab === "security" && (
                <div className="space-y-6 max-w-xl">
                  <h2 className="text-xl font-semibold text-slate-800">
                    Security Settings
                  </h2>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Current Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-slate-600 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200
                      focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>

                  <button className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium transition">
                    Save Changes
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
"use client";

import { UserButton } from "@clerk/nextjs";

export default function ApplicantPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Applicant Dashboard</h1>
        <UserButton afterSignOutUrl="/" />
      </header>
      <div className="max-w-4xl mx-auto">
        <p className="text-lg text-gray-700">Find and apply for jobs in Barangay 634</p>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/components/AuthProvider";

const departments = [
  {
    value: "Engineering",
    label: "💻 Engineering",
  },
  {
    value: "QA & Testing",
    label: "🧪 QA & Testing",
  },
  {
    value: "Teaching & Education",
    label: "📚 Teaching & Education",
  },
  {
    value: "Design",
    label: "🎨 Design",
  },
  {
    value: "Product Management",
    label: "📦 Product Management",
  },
  {
    value: "HR",
    label: "👥 HR",
  },
  {
    value: "Sales",
    label: "💼 Sales",
  },
  {
    value: "Marketing",
    label: "📢 Marketing",
  },
  {
    value: "Finance",
    label: "💰 Finance",
  },
  {
    value: "Other",
    label: "🔹 Other",
  },
];

const roles = {
  Engineering: [
    "Frontend Developer",
    "Backend Developer",
    "Full Stack Developer",
    "Software Engineer",
    "Mobile Developer",
    "DevOps Engineer",
    "Cloud Engineer",
  ],

  "QA & Testing": [
    "QA Engineer",
    "QA Analyst",
    "Automation Tester",
    "Manual Tester",
    "Test Engineer",
    "QA Lead",
  ],

  "Teaching & Education": [
    "Teacher",
    "Professor",
    "Tutor",
    "Lecturer",
    "Academic Coordinator",
    "Subject Matter Expert",
  ],

  Design: [
    "UI/UX Designer",
    "Product Designer",
    "Graphic Designer",
    "Web Designer",
    "Visual Designer",
  ],

  "Product Management": [
    "Product Manager",
    "Associate Product Manager",
    "Product Analyst",
    "Business Analyst",
  ],

  HR: [
    "HR Executive",
    "HR Manager",
    "HR Business Partner",
    "Recruiter",
    "Talent Acquisition Specialist",
  ],

  Sales: [
    "Sales Executive",
    "Sales Manager",
    "Business Development Executive",
    "Business Development Manager",
  ],

  Marketing: [
    "Marketing Executive",
    "Marketing Manager",
    "Digital Marketing Specialist",
    "SEO Specialist",
    "Content Marketing Specialist",
  ],

  Finance: [
    "Financial Analyst",
    "Accountant",
    "Finance Executive",
    "Finance Manager",
  ],

  Other: ["Other"],
};

const experiences = [
  "Fresher",
  "1 Year",
  "2 Years",
  "3 Years",
  "4 Years",
  "5+ Years",
];

export default function SignupPage() {
  const router = useRouter();
  const { signup } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    department: "",
    role: "",
    experience: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "department") {
      setForm((prev) => ({
        ...prev,
        department: value,
        role: "",
      }));

      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.password ||
      !form.confirmPassword ||
      !form.department ||
      !form.role ||
      !form.experience
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (form.name.trim().length < 2) {
      setError("Please enter a valid name.");
      return;
    }

    if (form.password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);

      const user = signup({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        department: form.department,
        role: form.role,
        experience: form.experience,
      });

      console.log("New user created:", user);

      router.push("/dashboard");
    } catch (error) {
      console.error("Signup error:", error);

      setError(error.message || "Signup failed.");
    } finally {
      setLoading(false);
    }
  };

  const availableRoles = form.department ? roles[form.department] || [] : [];

  return (
    <main className="min-h-screen bg-[#020617] text-white flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-4xl">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-600">
            <span className="text-2xl">🤖</span>
          </div>

          <h1 className="text-3xl font-bold">Create your account</h1>

          <p className="mt-2 text-sm text-slate-400">
            Start practicing with InterviewAI
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-[#0b1120] p-6 md:p-8 shadow-xl">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  autoComplete="name"
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Your email must be unique.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Department
                </label>

                <select
                  name="department"
                  value={form.department}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                >
                  <option value="">Select your department</option>

                  {departments.map((department) => (
                    <option key={department.value} value={department.value}>
                      {department.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Job Role
                </label>

                <select
                  name="role"
                  value={form.role}
                  onChange={handleChange}
                  disabled={!form.department}
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <option value="">
                    {form.department
                      ? "Select your job role"
                      : "Select department first"}
                  </option>

                  {availableRoles.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Experience
                </label>

                <select
                  name="experience"
                  value={form.experience}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                >
                  <option value="">Select your experience</option>

                  {experiences.map((experience) => (
                    <option key={experience} value={experience}>
                      {experience}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Minimum 6 characters"
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-300">
                  Confirm Password
                </label>

                <input
                  type="password"
                  name="confirmPassword"
                  value={form.confirmPassword}
                  onChange={handleChange}
                  placeholder="Confirm password"
                  autoComplete="new-password"
                  className="w-full rounded-lg border border-slate-700 bg-[#111827] px-4 py-3 text-white outline-none transition focus:border-blue-500"
                />
              </div>
            </div>

            {form.department && form.role && form.experience && (
              <div className="mt-5 rounded-lg border border-blue-900/50 bg-blue-950/20 px-4 py-4">
                <p className="mb-3 text-xs font-medium uppercase tracking-wide text-blue-400">
                  Interview Profile
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <p className="text-xs text-slate-500">Department</p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {form.department}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Role</p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {form.role}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs text-slate-500">Experience</p>

                    <p className="mt-1 text-sm font-medium text-white">
                      {form.experience}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {error && (
              <div className="mt-5 rounded-lg border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-400">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create Account"}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              Login
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

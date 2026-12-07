import { useEffect, useState } from "react";
import {
  User,
  School,
  Bell,
  ShieldCheck,
  Database,
  Clock,
  Save,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Mail,
  BadgeCheck,
  FileText,
  X,
} from "lucide-react";

import PageHeader from "../components/PageHeader";
import { supabase } from "../lib/supabase";

// Official school information
const SCHOOL_INFORMATION = {
  name: "Santiago National High School",
  schoolCode: "304698",
  division: "Schools Division of Agusan del Norte",
  region: "Caraga — Region XIII",
  location: "Santiago, Agusan del Norte",
};

export default function Settings() {
  const [profile, setProfile] = useState(null);
  const [authUser, setAuthUser] = useState(null);

  const [notificationsEnabled, setNotificationsEnabled] = useState(
    () => window.localStorage.getItem("arms_notifications_enabled") !== "false"
  );
  const [autoMonitoringEnabled, setAutoMonitoringEnabled] = useState(
    () => window.localStorage.getItem("arms_auto_monitoring_enabled") !== "false"
  );
  const [showTerms, setShowTerms] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);

  const loadSettingsData = async () => {
    try {
      setLoading(true);
      setError("");

      // Get the currently authenticated user
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) {
        throw authError;
      }

      if (!user) {
        throw new Error("No authenticated user found.");
      }

      setAuthUser(user);

      // Get the user's profile
      const { data: profileData, error: profileError } = await supabase
        .from("profiles")
        .select(
          `
            id,
            school_id,
            full_name,
            email,
            role,
            grade_level,
            strand,
            section,
            status
          `
        )
        .eq("id", user.id)
        .maybeSingle();

      if (profileError) {
        throw profileError;
      }

      setProfile(profileData);
    } catch (err) {
      console.error("ARMS Settings loading error:", err);
      setError(err.message || "Unable to load account information.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettingsData();
  }, []);

  const handleSave = () => {
    window.localStorage.setItem(
      "arms_notifications_enabled",
      String(notificationsEnabled)
    );
    window.localStorage.setItem(
      "arms_auto_monitoring_enabled",
      String(autoMonitoringEnabled)
    );
    setSaved(true);

    setTimeout(() => {
      setSaved(false);
    }, 3000);
  };

  const formatRole = (role) => {
    if (!role) return "Not specified";

    return role
      .toString()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  const formatStatus = (status) => {
    if (!status) return "Not specified";

    return status
      .toString()
      .replaceAll("_", " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <PageHeader
          title="Settings"
          description="Configure ARMS system and account preferences."
        />

        <div className="flex min-h-[300px] items-center justify-center rounded-2xl border border-white/10 bg-[#151515]">
          <div className="flex items-center gap-3 text-gray-400">
            <Loader2 className="animate-spin" size={20} />
            Loading account settings...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <PageHeader
        title="Settings"
        description="Configure ARMS system and account preferences."
      />

      {/* Error Message */}
      {error && (
        <div className="flex items-start gap-3 rounded-2xl border border-red-500/20 bg-red-500/5 p-5">
          <AlertCircle
            className="mt-0.5 shrink-0 text-red-400"
            size={20}
          />

          <div>
            <h3 className="font-medium text-red-300">
              Unable to load account information
            </h3>

            <p className="mt-1 text-sm leading-6 text-red-200/70">
              {error}
            </p>

            <button
              type="button"
              onClick={loadSettingsData}
              className="mt-3 rounded-lg border border-red-400/30 px-3 py-2 text-sm text-red-300 transition hover:bg-red-400/10"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Account Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <User size={19} className="text-gray-300" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Account Information
            </h2>

            <p className="text-sm text-gray-500">
              Information retrieved from Supabase Authentication and Profiles.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Full Name */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Full Name
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                <User size={16} className="text-gray-500" />
                {profile?.full_name || "Not specified"}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Email Address
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                <Mail size={16} className="text-gray-500" />
                {profile?.email || authUser?.email || "Not specified"}
              </div>
            </div>

            {/* Role */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Account Role
              </label>

              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                <BadgeCheck size={16} className="text-gray-500" />
                {formatRole(profile?.role)}
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Account Status
              </label>

              <div
                className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-sm ${
                  profile?.status === "active"
                    ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-400"
                    : "border-yellow-500/20 bg-yellow-500/5 text-yellow-400"
                }`}
              >
                <CheckCircle2 size={16} />
                {formatStatus(profile?.status)}
              </div>
            </div>
          </div>

          {/* User ID */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <label className="mb-2 block text-sm text-gray-400">
              Authentication User ID
            </label>

            <div className="break-all rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-xs text-gray-500">
              {authUser?.id || "Unavailable"}
            </div>
          </div>
        </div>
      </section>

      {/* School Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <School size={19} className="text-gray-300" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              School Information
            </h2>

            <p className="text-sm text-gray-500">
              Official school and academic information associated with ARMS.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* School Name */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                School Name
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                {SCHOOL_INFORMATION.name}
              </div>
            </div>

            {/* Official School Code */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                DepEd School ID
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 font-mono text-sm text-white">
                {SCHOOL_INFORMATION.schoolCode}
              </div>
            </div>

            {/* Division */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Division
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm leading-6 text-white">
                {SCHOOL_INFORMATION.division}
              </div>
            </div>

            {/* Region */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Region
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                {SCHOOL_INFORMATION.region}
              </div>
            </div>

            {/* Location */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm text-gray-400">
                Location
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                {SCHOOL_INFORMATION.location}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Monitoring Preferences */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <Bell size={19} className="text-gray-300" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              Monitoring Preferences
            </h2>

            <p className="text-sm text-gray-500">
              Configure monitoring-related interface preferences.
            </p>
          </div>
        </div>

        <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#151515]">
          {/* Automatic Monitoring */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex items-start gap-4">
              <Clock className="mt-1 text-gray-400" size={19} />

              <div>
                <h3 className="font-medium text-white">
                  Automatic Monitoring Sessions
                </h3>

                <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
                  Automatically activate and end monitoring sessions based on
                  the class schedule.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                setAutoMonitoringEnabled(!autoMonitoringEnabled)
              }
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                autoMonitoringEnabled ? "bg-emerald-500" : "bg-gray-700"
              }`}
              aria-label="Toggle automatic monitoring"
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  autoMonitoringEnabled ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>

          {/* Notifications */}
          <div className="flex items-center justify-between gap-6 p-6">
            <div className="flex items-start gap-4">
              <Bell className="mt-1 text-gray-400" size={19} />

              <div>
                <h3 className="font-medium text-white">
                  Monitoring Notifications
                </h3>

                <p className="mt-1 max-w-xl text-sm leading-6 text-gray-500">
                  Receive notifications when monitoring events or violations
                  are recorded.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={async () => {
                const nextValue = !notificationsEnabled;
                setNotificationsEnabled(nextValue);
                window.localStorage.setItem(
                  "arms_notifications_enabled",
                  String(nextValue)
                );
                if (
                  nextValue &&
                  "Notification" in window &&
                  Notification.permission === "default"
                ) {
                  await Notification.requestPermission();
                }
              }}
              className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                notificationsEnabled ? "bg-emerald-500" : "bg-gray-700"
              }`}
              aria-label="Toggle monitoring notifications"
            >
              <span
                className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                  notificationsEnabled ? "left-6" : "left-1"
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* System Information */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <Database size={19} className="text-gray-300" />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-white">
              System Information
            </h2>

            <p className="text-sm text-gray-500">
              Technical information about the ARMS platform.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#151515] p-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Database Provider */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Database Provider
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                Supabase
              </div>
            </div>

            {/* System Timezone */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                System Timezone
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                Asia/Manila — Philippine Time
              </div>
            </div>

            {/* Platform */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                Platform
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                React + Vite
              </div>
            </div>

            {/* System Version */}
            <div>
              <label className="mb-2 block text-sm text-gray-400">
                System Version
              </label>

              <div className="rounded-xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white">
                ARMS v1.0.0
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security Notice */}
      <section className="space-y-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
            <FileText size={19} className="text-gray-300" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-white">
              Terms and Conditions
            </h2>
            <p className="text-sm text-gray-500">
              Review ARMS policies for authorized and responsible use.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#151515] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium text-white">ARMS Terms and Conditions</p>
            <p className="mt-1 text-sm text-gray-500">
              Effective Date: [Insert Date]
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowTerms(true)}
            className="arms-button rounded-xl px-4 py-3 text-sm font-semibold"
          >
            Read Terms
          </button>
        </div>
      </section>

      <section className="rounded-2xl border border-blue-500/20 bg-blue-500/5 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck
            className="mt-0.5 text-blue-400"
            size={20}
          />

          <div>
            <h3 className="font-medium text-blue-300">
              Security and Privacy
            </h3>

            <p className="mt-1 text-sm leading-6 text-blue-200/70">
              ARMS should only collect monitoring data authorized by the
              school. Student information and application activity must be
              protected through proper authentication, database permissions,
              and privacy policies.
            </p>
          </div>
        </div>
      </section>

      {/* Save Button */}
      <div className="flex items-center justify-end gap-4 border-t border-white/10 pt-6">
        {saved && (
          <div className="flex items-center gap-2 text-sm text-emerald-400">
            <CheckCircle2 size={16} />
            Preferences saved locally
          </div>
        )}

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-black transition hover:bg-gray-200"
        >
          <Save size={17} />
          Save Preferences
        </button>
      </div>

      {showTerms && (
        <TermsModal onClose={() => setShowTerms(false)} />
      )}
    </div>
  );
}

function TermsModal({ onClose }) {
  const sections = [
    ["1. Purpose of the Application", "ARMS is an educational monitoring system that assists authorized teachers and school personnel in monitoring student mobile application usage during authorized classroom sessions. It provides real-time application usage monitoring, student account and device registration, application usage detection, configurable restrictions, notifications, logs, and violation reports."],
    ["2. User Accounts and Registration", "Users must provide accurate and valid information. Only authorized teachers, students, and school personnel may access the system according to their assigned roles. Students must register and authorize Android devices before classroom monitoring. Users are responsible for account credentials and must not share accounts or allow unauthorized access."],
    ["3. Device Registration and Compatibility", "ARMS supports compatible Android mobile devices. Students must complete device registration and authorization before monitoring. Only necessary permissions should be granted. Functionality may vary by Android version, manufacturer, hardware, network, and permissions. ARMS does not guarantee compatibility with iOS or unsupported operating systems."],
    ["4. Monitoring and Application Restrictions", "Monitoring must occur only on registered student devices during authorized classroom sessions. Teachers may configure restrictions according to classroom requirements and school policies. Restricted application events may be recorded and a configured restriction may be applied. Records may include student identifier, application name, date and time, usage status, and monitoring events."],
    ["5. Student Privacy and Data Protection", "ARMS is designed to collect application-level monitoring information only within authorized classroom sessions. It does not intend to collect or display private messages, passwords, personal photographs or videos, private documents, or browsing history. Monitoring information is accessible only to authorized users and must not be disclosed or misused."],
    ["6. Responsibilities of Users", "Students must provide accurate information, register authorized devices, follow device-use policies, avoid bypassing the system, and respect others’ privacy. Teachers must use ARMS only for authorized monitoring, keep information confidential, review records fairly, and avoid monitoring outside authorized sessions. Administrators must manage access and protect stored information."],
    ["7. Prohibited Activities", "Users may not access accounts without permission, manipulate or damage ARMS, bypass security features, interfere with monitoring, monitor unregistered devices or individuals without authorization, share screenshots or student records without permission, or use the platform for harassment, discrimination, intimidation, or unauthorized purposes."],
    ["8. System Availability and Limitations", "ARMS may experience interruptions caused by maintenance, server problems, internet connectivity, or technical issues. Monitoring accuracy and response time may vary. ARMS supplements classroom supervision and does not replace professional judgment or direct teacher responsibilities."],
    ["9. Data Storage and Account Security", "Account information and monitoring records may be stored to support intended functions. Access must follow authorized roles. Suspected unauthorized access or compromised accounts must be reported to the designated administrator. Data retention, correction, deletion, and access requests are handled according to school policies and privacy requirements."],
    ["10. Updates and Modifications", "The developers may improve, update, or modify ARMS features to enhance performance, security, compatibility, and usability. Significant changes must be communicated through appropriate announcements or notifications. Continued use constitutes acknowledgment of updated terms, subject to applicable consent requirements."],
    ["11. Suspension or Termination of Access", "Access may be suspended or terminated for violations, unauthorized access, misuse of student information, threats to system security, or loss of authorization. Appropriate notice and review procedures must be followed according to school policies."],
    ["12. Acceptance of Terms", "By registering for or using ARMS, users acknowledge that they have read and understood these Terms and Conditions. Users agree to use the system responsibly, respect privacy, and follow applicable classroom monitoring rules. For minors, required authorization or consent must be obtained from a parent or guardian and the appropriate school authority."],
  ];

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="arms-terms-title">
      <div className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 id="arms-terms-title" className="text-xl font-bold text-[#263746]">ARMS Terms and Conditions</h2>
            <p className="mt-1 text-sm text-slate-500">Effective Date: [Insert Date]</p>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" aria-label="Close Terms and Conditions">
            <X size={20} />
          </button>
        </div>
        <div className="max-h-[68vh] overflow-y-auto px-6 py-5">
          <p className="text-sm leading-7 text-slate-700">
            Welcome to ARMS (Application Real-Time Monitoring System). These Terms and Conditions govern access to and use of the ARMS web platform and mobile application.
          </p>
          <div className="mt-5 space-y-5">
            {sections.map(([title, text]) => (
              <section key={title}>
                <h3 className="font-semibold text-[#263746]">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{text}</p>
              </section>
            ))}
          </div>
          <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600">
            <p><strong>ARMS – Application Real-Time Monitoring System</strong></p>
            <p className="mt-1">Promoting responsible smartphone usage through technology-assisted classroom management.</p>
            <p className="mt-2">System Developer / Research Team: ARMS Development Team</p>
            <p>School: Santiago National High School</p>
            <p>Contact Information: jusaymarkdave23@gmail.com</p>
            <p>Privacy Concerns: Mark Dave S. Jusay</p>
          </div>
        </div>
      </div>
    </div>
  );
}
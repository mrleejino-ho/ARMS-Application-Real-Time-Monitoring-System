import { X } from "lucide-react";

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

export default function TermsModal({ onClose }) {
  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="arms-terms-title"
    >
      <div className="max-h-[92vh] w-full max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-slate-200 px-6 py-5">
          <div>
            <h2 id="arms-terms-title" className="text-xl font-bold text-[#263746]">
              ARMS Terms and Conditions
            </h2>
            <p className="mt-1 text-sm text-slate-500">Effective Date: [Insert Date]</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            aria-label="Close Terms and Conditions"
          >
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

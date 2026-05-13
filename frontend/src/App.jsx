import { useState } from "react";
import API from "./services/api";

export default function App() {
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState("");

  const sendMessage = async () => {
  try {
    console.log("Sending request...");

    const res = await API.post("/chat", {
      message: message,
    });

    console.log("API RESPONSE:", res.data);

    setResponse(res.data.response || res.data.error);

  } catch (error) {
    console.error("FRONTEND ERROR:", error);

    setResponse("AI connection error");
  }
};

  return (
    <div className="min-h-screen bg-slate-100 p-6">
      {/* Navbar */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 p-6 mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            AI-First CRM
          </h1>

          <p className="text-slate-500 mt-1">
            HCP Interaction Management
          </p>
        </div>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-2xl font-medium">
          + New Interaction
        </button>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Sidebar */}
        <div className="col-span-2 bg-white rounded-3xl p-5 shadow-sm border border-slate-200 h-[80vh]">
          <div className="space-y-3">
            <SidebarItem title="Dashboard" active />
            <SidebarItem title="HCP Profiles" />
            <SidebarItem title="Interactions" />
            <SidebarItem title="AI Insights" />
            <SidebarItem title="Follow Ups" />
            <SidebarItem title="Reports" />
          </div>
        </div>

        {/* Main */}
        <div className="col-span-7 space-y-6">
          {/* Welcome */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-2">
              Welcome Back 👋
            </h2>

            <p className="text-blue-100">
              AI-powered HCP interaction logging system.
            </p>
          </div>

          {/* AI Chat */}
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-800">
                Log HCP Interaction
              </h2>

              <p className="text-slate-500 mt-1">
                Enter interaction notes and let AI summarize.
              </p>
            </div>

            <textarea
              className="w-full border border-slate-300 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="6"
              placeholder="Met Dr. Sharma today and discussed diabetes treatment..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>

            <div className="flex justify-end mt-4">
              <button
                onClick={sendMessage}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-semibold"
              >
                Send to AI
              </button>
            </div>

            {response && (
              <div className="mt-6 bg-slate-50 border border-slate-200 rounded-2xl p-5">
                <h3 className="font-bold text-slate-800 mb-3">
                  AI Summary
                </h3>

                <p className="text-slate-700 leading-relaxed">
                  {response}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel */}
        <div className="col-span-3 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-5">
              HCP Profile
            </h3>

            <div className="space-y-4">
              <InfoRow label="Doctor" value="Dr. Sharma" />
              <InfoRow label="Specialty" value="Endocrinologist" />
              <InfoRow label="Hospital" value="Apollo Hospital" />
              <InfoRow label="Location" value="Mumbai" />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-xl font-bold text-slate-800 mb-5">
              AI Suggestions
            </h3>

            <div className="space-y-3">
              <Suggestion text="Schedule follow-up visit" />
              <Suggestion text="Send clinical brochure" />
              <Suggestion text="Share patient education material" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SidebarItem({ title, active = false }) {
  return (
    <button
      className={`w-full text-left px-4 py-3 rounded-2xl font-medium ${
        active
          ? "bg-blue-600 text-white"
          : "text-slate-600 hover:bg-slate-100"
      }`}
    >
      {title}
    </button>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-800">{value}</span>
    </div>
  );
}

function Suggestion({ text }) {
  return (
    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-blue-800 text-sm font-medium">
      {text}
    </div>
  );
}
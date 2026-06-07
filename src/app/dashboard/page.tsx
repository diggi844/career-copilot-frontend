
"use client";

import { useState, useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import UploadResume from "@/components/UploadResume";
import api from "@/lib/api";

export default function Dashboard() {
  const [message, setMessage] = useState("");
  const [sessionId, setSessionId] = useState("");
  const [resumeData, setResumeData] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(false);

  const [country, setCountry] = useState("India");
  const [city, setCity] = useState("Bengaluru");
  const [workMode, setWorkMode] = useState("Remote");

  const [jobs, setJobs] = useState<any[]>([]);
  const [jobsLoading, setJobsLoading] = useState(false);

  const [chatMessages, setChatMessages] = useState([
    {
      role: "assistant",
      content:
        "👋 Hi! Upload your resume and I can help with ATS Analysis, Resume Improvement, Mock Interviews, Career Roadmaps and Job Recommendations."
    }
  ]);

  const sendMessage = async (text?: string) => {
  const finalMessage = text || message;

  if (!finalMessage.trim()) return;

  if (!sessionId) {
    setChatMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "Please upload and analyze a resume first."
      }
    ]);

    return;
  }

  setChatMessages((prev) => [
    ...prev,
    {
      role: "user",
      content: finalMessage
    }
  ]);

  setMessage("");
  setIsLoading(true);
  try {

    const response = await api.post(
      "/chat",
      {
        session_id: sessionId,
        message: finalMessage
      }
    );

    setChatMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content: response.data.response
      }
    ]);
   setIsLoading(false); 

  } catch (error) {

    console.error(error);
    setIsLoading(false);

    setChatMessages((prev) => [
      ...prev,
      {
        role: "assistant",
        content:
          "Something went wrong while contacting the AI."
      }
    ]);
  }
};

const fetchJobs = async () => {

  if (!sessionId) return;

  setJobsLoading(true);

  try {

    const response = await api.post(
      "/jobs",
      {
        session_id: sessionId,
        country,
        city,
        work_mode: workMode
      }
    );
    console.log(response.data);
    setJobs(
      response.data.jobs || []
    );

  } catch (error) {

    console.error(error);

  } finally {

    setJobsLoading(false);

  }
};
useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [chatMessages]);
  return (
    <main
      className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-indigo-950
      to-slate-950
      text-white
      "
    >
      <div className="max-w-7xl mx-auto p-8">

        {/* Header */}
        <div className="mb-10">
          <h1 className="text-5xl font-bold">
            Career Copilot AI
          </h1>

          <p className="text-slate-400 mt-3">
            Resume Intelligence • Interview Prep • Career Growth
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-12 gap-6">

          {/* LEFT PANEL */}
          <div className="col-span-5 space-y-6">

            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              "
            >
              <h2 className="text-xl font-semibold mb-4">
                Resume Analysis
              </h2>

              {/* UploadResume Component goes here */}
              <UploadResume
                onUploadSuccess={(data) => {
                  setSessionId(data.session_id);

                  localStorage.setItem(
                    "session_id",
                    data.session_id
                  );

                  localStorage.setItem(
                    "resume_text",
                    data.resume_text
                  );

                  localStorage.setItem(
                    "top_role",
                    data.role_recommendations.roles[0].role
                  );


                  setResumeData(data);

                  setChatMessages((prev) => [
                    ...prev,
                    {
                      role: "assistant",
                      content:
                        "✅ Resume analyzed successfully. Ask me anything about your resume, interviews, jobs or career growth.",
                    },
                  ]);
                }}
              />
            </div>

            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              "
            >
              <h2 className="text-xl font-semibold">
                ATS Score
              </h2>

              {resumeData ? (
                <>
                  <div className="mt-6 text-6xl font-bold text-cyan-400">
                    {resumeData.ats_analysis.ats_score}
                  </div>

                  <p className="text-slate-400 mt-2">
                    Strong Match
                  </p>
                </>
              ) : (
                <p className="text-slate-400 mt-2">
                  Upload a resume
                </p>
              )}
            </div>
            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              "
            >
              <h2 className="text-xl font-semibold mb-4">
                💪 Strengths
              </h2>

              {resumeData ? (
                <div className="space-y-2">
                  {resumeData.ats_analysis.strengths.map(
                    (item: string, index: number) => (
                      <div key={index}>
                        ✅ {item}
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="text-slate-400">
                  Upload a resume
                </p>
              )}
            </div>
            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              "
            >
              <h2 className="text-xl font-semibold mb-4">
                🎯 Areas To Improve
              </h2>

              {resumeData ? (
                <div className="space-y-2">
                  {resumeData.ats_analysis.weaknesses.map(
                    (item: string, index: number) => (
                      <div key={index}>
                        ⚠️ {item}
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="text-slate-400">
                  Upload a resume
                </p>
              )}
            </div>
            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              "
            >
              <h2 className="text-xl font-semibold mb-4">
                🎯 Recommended Roles
              </h2>

              {resumeData?.role_recommendations?.roles ? (
                <div className="space-y-4">
                  {resumeData.role_recommendations.roles.map(
                    (role: any, index: number) => (
                      <div
                        key={index}
                        className="bg-white/5 rounded-xl p-3"
                      >
                        <div className="flex justify-between">
                          <span className="font-semibold">
                            {role.role}
                          </span>

                          <span className="text-cyan-400">
                            {role.match_percentage}%
                          </span>
                        </div>

                        <div className="w-full bg-white/10 h-2 rounded mt-2">
                          <div
                            className="bg-cyan-400 h-2 rounded"
                            style={{
                              width: `${role.match_percentage}%`,
                            }}
                          />
                        </div>

                        <p className="text-xs text-slate-400 mt-2">
                          {role.reason}
                        </p>
                      </div>
                    )
                  )}
                </div>
              ) : (
                <p className="text-slate-400">
                  Upload a resume to see role recommendations
                </p>
              )}
                        </div>

            

          </div>

          {/* RIGHT PANEL */}
          <div className="col-span-7">

            <div
              className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              h-[700px]
              flex
              flex-col
              "
            >
              {/* JOBS SECTION */}

<div className="p-6 border-b border-white/10">

  <div className="flex items-center justify-between mb-4">

    <h2 className="text-2xl font-semibold">
      💼 Find Jobs
    </h2>

    <span className="text-cyan-400">
      {jobs.length} Jobs
    </span>

  </div>

  <div className="grid grid-cols-4 gap-3">

    <select
      value={country}
      onChange={(e) =>
        setCountry(e.target.value)
      }
      className="
      bg-white/5
      border border-white/10
      rounded-xl
      p-3
      "
    >
      <option>India</option>
      <option>United States</option>
      <option>Canada</option>
      <option>United Kingdom</option>
    </select>

    <select
      value={city}
      onChange={(e) =>
        setCity(e.target.value)
      }
      className="
      bg-white/5
      border border-white/10
      rounded-xl
      p-3
      "
    >
      <option>Bengaluru</option>
      <option>Hyderabad</option>
      <option>Pune</option>
      <option>Mumbai</option>
      <option>Delhi</option>
    </select>

    <select
      value={workMode}
      onChange={(e) =>
        setWorkMode(e.target.value)
      }
      className="
      bg-white/5
      border border-white/10
      rounded-xl
      p-3
      "
    >
      <option>Remote</option>
      <option>Hybrid</option>
      <option>Onsite</option>
    </select>

    <button
      onClick={fetchJobs}
      disabled={jobsLoading}
      className="
      bg-cyan-500
      hover:bg-cyan-400
      rounded-xl
      font-semibold
      "
    >
      {jobsLoading
        ? "Searching..."
        : "Find Jobs"}
    </button>

  </div>

  {jobs.length > 0 && (

    <div
      className="
      mt-4
      max-h-[250px]
      overflow-y-auto
      space-y-3
      "
    >

      {jobs.map((job, index) => (

        <div
          key={index}
          className="
          bg-white/5
          rounded-xl
          p-3
          "
        >

          <div className="font-semibold">
            {job.title}
          </div>

          <div className="text-sm text-slate-400">
            {job.company}
          </div>

          <div className="text-xs text-slate-500">
            {job.location || "Remote"}
          </div>

          <a
            href={job.apply_link}
            target="_blank"
            rel="noopener noreferrer"
            className="
            text-cyan-400
            text-sm
            "
          >
            Apply →
          </a>

        </div>

      ))}

    </div>

  )}

</div>
              {/* Chat Header */}
              <div className="p-6 border-b border-white/10">
                <h2 className="text-2xl font-semibold">
                  AI Career Coach
                </h2>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-6">

                <div className="space-y-4">
  {chatMessages.map((msg, index) => (
                <div
                  key={index}
                  className={
                    msg.role === "assistant"
                      ? "bg-indigo-500/20 rounded-2xl p-4 max-w-xl"
                      : "bg-cyan-500/20 rounded-2xl p-4 ml-auto max-w-xl"
                  }
                >
                  <div className="whitespace-pre-wrap">
                    {msg.content}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="bg-indigo-500/20 rounded-2xl p-4 max-w-xl">
                  🤖 AI is thinking...
                </div>
              )}
            </div>
            <div ref={messagesEndRef} />


                {/* Suggested Actions */}
                <div className="mt-6 flex flex-wrap gap-3">

                  <button
                    onClick={() => sendMessage("Improve my resume")}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 transition"
                  >
                    ✨ Improve Resume
                  </button>

                  <button
                    onClick={() => {
                    window.location.href = "/interview";
                  }}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 transition"
                  >
                    🎯 Mock Interview
                  </button>

                  <button
                    onClick={() => sendMessage("What skills am I missing?")}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 transition"
                  >
                    📈 Missing Skills
                  </button>

                  <button
                    onClick={() => sendMessage("Create a career roadmap")}
                    className="px-4 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/40 transition"
                  >
                    🚀 Career Roadmap
                  </button>

                </div>

              </div>

              {/* Input */}
              <div className="p-6 border-t border-white/10">

                <div className="flex gap-3">

                  <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        sendMessage();
                      }
                    }}
                    placeholder="Ask anything about your career..."
                    className="
                    flex-1
                    bg-white/5
                    border
                    border-white/10
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                    "
                  />

                  <button
                    disabled={isLoading}
                    onClick={() => sendMessage()}
                    className="
                    bg-cyan-500
                    hover:bg-cyan-400
                    px-6
                    rounded-xl
                    font-semibold
                    disabled:opacity-50
                    "
                  >
                    {isLoading ? "Sending..." : "Send"}
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
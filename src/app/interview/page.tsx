"use client";

import { useState, useEffect } from "react";
import api from "@/lib/api";

export default function InterviewPage() {

  const [questions, setQuestions] =
  useState<string[]>([]);

  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [currentQuestion, setCurrentQuestion] =
    useState("");

  const [answer, setAnswer] =
    useState("");

  const [interviewSessionId, setInterviewSessionId] =
    useState("");
  
  const [finalReport, setFinalReport] =
  useState("");  

  const [role, setRole] =
  useState("");

  const parts =
  currentQuestion.split("|");

  const isMCQ =
    parts[0] === "MCQ";  

  useEffect(() => {

    const loadInterview = async () => {

      try {

        const resumeText =
          localStorage.getItem(
            "resume_text"
          );

        const role =
          localStorage.getItem(
            "top_role"
          );
  

        const response =
          await api.post(
            "/interview/start",
            {
              resume_text: resumeText,
              role: role
            }
          );

        setInterviewSessionId(
          response.data.session_id
        );

        setCurrentQuestion(
          response.data.question
        );

        setRole(
          response.data.role
        );

      } catch (error) {

        console.error(
          "Interview Start Error",
          error
        );

      }

    };

    loadInterview();

  }, []); 

  const submitAnswer = async () => {

    try {

      const response =
        await api.post(
          "/interview/answer",
          {
            session_id:
              interviewSessionId,
            answer
          }
        );

      if (
        response.data.completed
      ) {

        setFinalReport(
          response.data.feedback
        );

        return;
      }

      setCurrentQuestion(
        response.data.next_question
      );

      setAnswer("");

      setQuestionIndex(
        (prev) => prev + 1
      );

    } catch (error) {

      console.error(error);

    }

  };

  if (finalReport) {

  return (

    <main
      className="
      min-h-screen
      bg-slate-950
      text-white
      p-8
      "
    >

      <div
        className="
        max-w-4xl
        mx-auto
        bg-white/5
        rounded-3xl
        p-8
        "
      >

        <>
          <h1
            className="
            text-4xl
            font-bold
            mb-2
            "
          >
            🎉 Interview Complete
          </h1>

          <p
            className="
            text-slate-400
            mb-8
            "
          >
            AI Interview Evaluation Report
          </p>
        </>

        <div
          className="
          whitespace-pre-wrap
          leading-8
          text-lg
          bg-white/5
          border
          border-white/10
          rounded-2xl
          p-6
          "
        >
          {finalReport}
          <button
            onClick={() => {
              window.location.href = "/";
            }}
            className="
            mt-6
            bg-cyan-500
            hover:bg-cyan-400
            px-6
            py-3
            rounded-xl
            font-semibold
            "
          >
            Back To Dashboard
        </button>
        </div>

      </div>

    </main>

  );

}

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
      <div className="max-w-5xl mx-auto p-8">

        {/* Header */}

        <div className="mb-8">

          <h1 className="text-5xl font-bold">
            🎯 AI Mock Interview
          </h1>

          <p className="text-slate-400 mt-2">
            Resume Based Technical Assessment
          </p>

        </div>

        {/* Interview Stats */}

        <div className="grid grid-cols-3 gap-4 mb-8">

          <div className="bg-white/5 rounded-2xl p-4">
            <div className="text-sm text-slate-400">
              Role
            </div>

            <div className="text-xl font-semibold">
              {role || "Interview"}
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-4">
            <div className="text-sm text-slate-400">
              Type
            </div>

            <div className="text-xl font-semibold">
              Mixed Interview
            </div>
          </div>

          <div className="bg-white/5 rounded-2xl p-4">
            <div className="text-sm text-slate-400">
              Question
            </div>

            <div className="text-xl font-semibold">
              {questionIndex + 1}/10
            </div>
          </div>

        </div>

        {/* Question Card */}

        <div
          className="
          bg-white/5
          backdrop-blur-xl
          border border-white/10
          rounded-3xl
          p-8
          "
        >

          <div
            className="
            inline-flex
            px-4
            py-2
            rounded-full
            bg-cyan-500/20
            text-cyan-300
            mb-6
            "
          >
            Multiple Choice Question
          </div>

          <h2
            className="
            text-2xl
            font-semibold
            mb-8
            "
          >
            {parts[1] || currentQuestion}
          </h2>

          {/* Options */}

          {isMCQ ? (

            <div className="space-y-4">

              {[2,3,4,5].map((index) => (

                <button
                  key={index}
                  onClick={() =>
                    setAnswer(parts[index])
                  }
                  className={`
                    w-full
                    text-left
                    border
                    rounded-2xl
                    p-4

                    ${
                      answer === parts[index]
                        ? "bg-cyan-500/30 border-cyan-400"
                        : "bg-white/5 border-white/10"
                    }
                  `}
                >
                  {parts[index]}
                </button>

              ))}

            </div>

          ) : (

            <textarea
              value={answer}
              onChange={(e) =>
                setAnswer(e.target.value)
              }
              rows={8}
              className="
              w-full
              bg-white/5
              border
              border-white/10
              rounded-2xl
              p-4
              "
              placeholder="Type your answer..."
            />

          )}

          {/* Actions */}

          <div className="flex gap-4 mt-8">

            <button
              onClick={submitAnswer}
              className="
              bg-cyan-500
              hover:bg-cyan-400
              px-6
              py-3
              rounded-xl
              font-semibold
              "
            >
              Submit Answer
            </button>

            <button
              onClick={() => {

                setAnswer("Skipped");

                submitAnswer();

              }}
              className="
              bg-white/10
              px-6
              py-3
              rounded-xl
              "
            >
              Skip
            </button>

          </div>

        </div>

      </div>
    </main>
  );
}
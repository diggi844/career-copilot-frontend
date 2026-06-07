"use client";

import { useState } from "react";
import api from "../lib/api";

interface UploadResumeProps {
  onUploadSuccess: (data: any) => void;
}

export default function UploadResume({
  onUploadSuccess,
}: UploadResumeProps) {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return;

    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const response = await api.post(
        "/upload/resume",
        formData
      );

      console.log(response.data);

      onUploadSuccess(response.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="space-y-4">

    <label
      className="
      flex
      flex-col
      items-center
      justify-center
      h-52
      border-2
      border-dashed
      border-cyan-400
      rounded-3xl
      cursor-pointer
      hover:border-cyan-300
      hover:bg-cyan-500/5
      transition-all
      "
    >
      <div className="text-5xl mb-3">
        📄
      </div>

      <h3 className="text-lg font-semibold">
        Upload Resume
      </h3>

      <p className="text-slate-400 mt-2">
        Drag & Drop or Click Here
      </p>

      <p className="text-xs text-slate-500 mt-2">
        PDF • DOCX • PNG • JPG
      </p>

      <input
        type="file"
        className="hidden"
        accept=".pdf,.doc,.docx,.png,.jpg,.jpeg"
        onChange={(e) =>
          setFile(
            e.target.files?.[0] || null
          )
        }
      />
    </label>

    {file && (
      <div
        className="
        bg-cyan-500/10
        border
        border-cyan-500/30
        rounded-xl
        p-3
        "
      >
        ✅ {file.name}
      </div>
    )}

    <button
      onClick={handleUpload}
      disabled={!file || loading}
      className="
      w-full
      h-12
      rounded-xl
      bg-cyan-500
      hover:bg-cyan-400
      font-semibold
      disabled:opacity-50
      "
    >
      {loading
        ? "Analyzing Resume..."
        : "Analyze Resume"}
    </button>

  </div>
);
}
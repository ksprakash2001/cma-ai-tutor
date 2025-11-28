import React, { useState } from "react";
import { API_BASE_URL } from "../config";

export default function UploadPDF() {
const [file, setFile] = useState(null);
const [mcqs, setMcqs] = useState([]);
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

const uploadFile = async () => {
if (!file) {
setError("Please select a PDF file.");
return;
}
setLoading(true);
setError("");
setMcqs([]);

const formData = new FormData();
formData.append("file", file);

try {
  const res = await fetch(`${API_BASE_URL}/upload_pdf`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (data.error) {
    setError(data.error);
  } else {
    setMcqs(data.mcqs || []);
  }
} catch (err) {
  setError("Upload failed. Try again.");
} finally {
  setLoading(false);
}
};

return (
<div className="p-6 max-w-xl mx-auto">
<h1 className="text-2xl font-bold mb-4">Upload PDF + Generate MCQs</h1>
<input
type="file"
accept="application/pdf"
onChange={(e) => setFile(e.target.files)}
className="mb-3"
/>
<button onClick={uploadFile} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded" >
{loading ? "Uploading..." : "Upload & Generate MCQs"}
</button>
  {error && <p className="text-red-600 mt-4">{error}</p>}

  {mcqs.length > 0 && (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-2">Generated MCQs:</h2>
      <ul className="list-disc pl-5 space-y-2">
        {mcqs.map((q, i) => (
          <li key={i}>
            <strong>Q:</strong> {q.question} <br />
            <strong>Options:</strong> {q.options.join(", ")} <br />
            <strong>Answer:</strong> {q.answer}
          </li>
        ))}
      </ul>
    </div>
  )}
</div>
);
}


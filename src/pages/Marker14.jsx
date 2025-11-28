import React, { useState } from "react";
import { API_BASE_URL } from "../config";

export default function Marker14() {
const [topic, setTopic] = useState("");
const [answer, setAnswer] = useState("");
const [loading, setLoading] = useState(false);

const generateAnswer = async () => {
if (!topic.trim()) return;
setLoading(true);
setAnswer("");
try {
  const res = await fetch(`${API_BASE_URL}/generate_14_marker`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ topic }),
  });
  const data = await res.json();
  setAnswer(data.answer);
} catch (error) {
  setAnswer("Error: Could not generate 14-marker answer.");
} finally {
  setLoading(false);
}
};

return (
<div className="p-6 max-w-xl mx-auto">
<h1 className="text-2xl font-bold mb-4">14-Marker Answer Generator</h1>
<input
type="text"
className="w-full p-3 border rounded mb-3"
placeholder="Enter topic for 14-marker"
value={topic}
onChange={(e) => setTopic(e.target.value)}
/>
<button onClick={generateAnswer} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded" >
{loading ? "Generating..." : "Generate"}
</button>
<div className="mt-4 whitespace-pre-wrap bg-gray-100 p-3 rounded min-h-[150px]">
{answer}
</div>
</div>
);
}
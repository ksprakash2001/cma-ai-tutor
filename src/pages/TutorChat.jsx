import React, { useState } from "react";
import { API_BASE_URL } from "../config";

export default function TutorChat() {
const [question, setQuestion] = useState("");
const [response, setResponse] = useState("");
const [loading, setLoading] = useState(false);

const sendMessage = async () => {
if (!question.trim()) return;
setLoading(true);
setResponse("");
try {
  const res = await fetch(`${API_BASE_URL}/tutor_chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question }),
  });
  const data = await res.json();
  setResponse(data.reply);
} catch (error) {
  setResponse("Error: Could not get response from AI Tutor.");
} finally {
  setLoading(false);
}
};

return (
<div className="p-6 max-w-xl mx-auto">
<h1 className="text-2xl font-bold mb-4">AI Tutor Chat</h1>
<textarea
rows={5}
className="w-full p-3 border rounded mb-3"
value={question}
onChange={(e) => setQuestion(e.target.value)}
placeholder="Ask any CMA question..."
/>
<button onClick={sendMessage} disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded" >
{loading ? "Thinking..." : "Ask"}
</button>
<div className="mt-4 whitespace-pre-wrap bg-gray-100 p-3 rounded min-h-[100px]">
{response}
</div>
</div>
);
}

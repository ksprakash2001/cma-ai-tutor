import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
return (
<div className="p-6 max-w-xl mx-auto">
<h1 className="text-3xl font-bold mb-6">Dashboard</h1>
<div className="space-y-4">
<Link to="/chat" className="block p-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition" >
AI Tutor Chat
</Link>
<Link to="/14marker" className="block p-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition" >
14-Marker Generator
</Link>
<Link to="/upload" className="block p-4 bg-blue-600 text-white rounded hover:bg-blue-700 transition" >
Upload PDF + MCQ Maker
</Link>
</div>
</div>
);
}
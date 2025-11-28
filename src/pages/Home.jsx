import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Home() {
return (
<div className="flex flex-col items-center text-center p-10 min-h-screen bg-gray-50">
<motion.h1
initial={{ opacity: 0, y: -20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 0.6 }}
className="text-4xl font-bold mb-6 text-blue-700"
>
CMA AI Tutor
</motion.h1>
  <motion.p
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ delay: 0.3, duration: 0.6 }}
    className="text-lg max-w-xl text-gray-700 mb-10"
  >
    Your AI-powered partner for CMA Inter Group 1 & Group 2. Learn theory, MCQs, and solve doubts instantly.
  </motion.p>

  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl">
    <Link to="/dashboard" className="p-6 bg-white shadow rounded-2xl hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2">Dashboard</h2>
      <p className="text-sm text-gray-600">Access all CMA tools in one place</p>
    </Link>

    <Link to="/chat" className="p-6 bg-white shadow rounded-2xl hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2">AI Tutor Chat</h2>
      <p className="text-sm text-gray-600">Ask doubts like a real teacher</p>
    </Link>

    <Link to="/14marker" className="p-6 bg-white shadow rounded-2xl hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2">14-Marker Generator</h2>
      <p className="text-sm text-gray-600">Generate exam-ready long answers</p>
    </Link>

    <Link to="/upload" className="p-6 bg-white shadow rounded-2xl hover:shadow-md transition">
      <h2 className="text-xl font-semibold mb-2">PDF Upload + MCQ Maker</h2>
      <p className="text-sm text-gray-600">Create MCQs from your study material</p>
    </Link>
  </div>
</div>
);
}

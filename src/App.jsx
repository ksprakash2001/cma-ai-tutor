import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import TutorChat from './pages/TutorChat';
import Marker14 from './pages/Marker14';
import UploadPDF from './pages/UploadPDF';

export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Home />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/chat" element={<TutorChat />} />
<Route path="/14marker" element={<Marker14 />} />
<Route path="/upload" element={<UploadPDF />} />
</Routes>
</BrowserRouter>
);
}
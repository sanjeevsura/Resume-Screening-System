import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Dashboard from '../pages/Dashboard';
import ResumeUpload from '../pages/ResumeUpload';
import JobUpload from '../pages/JobUpload';
import Ranking from '../pages/Ranking';
import SkillGap from '../pages/SkillGap';
import Analytics from '../pages/Analytics';
import Settings from '../pages/Settings';
import Login from '../pages/Login';
import NotFound from '../pages/NotFound';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Login />} />
      <Route path="/resume-upload" element={<ResumeUpload />} />
      <Route path="/job-upload" element={<JobUpload />} />
      <Route path="/ranking" element={<Ranking />} />
      <Route path="/skill-gap" element={<SkillGap />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="/settings" element={<Settings />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

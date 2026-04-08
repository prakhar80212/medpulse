import { Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/PatientDashboard';
import ReviewHub from './pages/ReviewHub';
import Analytics from './pages/Analytics';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/review-hub" element={<ReviewHub />} />
      <Route path="/analytics" element={<Analytics />} />
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  );
}
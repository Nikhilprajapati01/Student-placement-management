import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Companies from './pages/Companies';
import Placements from './pages/Placements';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="container mx-auto p-4 mt-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/companies" element={<Companies />} />
          <Route path="/placements" element={<Placements />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;

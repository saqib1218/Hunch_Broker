import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';

import Layout from './components/Layout/Layout';
import Creator from './pages/Creators/Creator';
import Login from './pages/Login/Login';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Navigate to="/creators" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/creators" element={<Creator />} />
      </Route>
    </Routes>
  );
}

export default App;

import React from 'react';
import { Outlet } from 'react-router-dom';

import Footer from '../Footer/Footer';
import Header from '../Header/Header';

export default function Layout() {
  return (
    <div className="min-h-screen max-w-[1350px] mx-auto">
      <Header />
      <div className="min-h-[calc(100vh-128px)]">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
}

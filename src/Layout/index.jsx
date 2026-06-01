import React from 'react';
import { Outlet } from 'react-router-dom';
import Footer from '../Components/Footer';
import Navbar from '../Components/Navbar';

export default function Layout() {
  return (
    <>
    <Navbar/>
      <main className="pt-20 md:pt-0  md:pb-0 pb-24">
      <Outlet/>
      </main>
      <Footer/>
    </>
  );
}

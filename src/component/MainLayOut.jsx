import React from 'react'
import Hadear1 from './layout/Hadear1'
import Hadear from './layout/Hadear'
import Footer from './layout/Footer'
import { Outlet } from 'react-router-dom';
import WhatsappIcon from '../pages/WhatsappIcon';
import TopBar from './layout/TopBar';

const MainLayOut = () => {
  return (
    <>
      {/* <TopBar /> */}
      {/* <Hadear1 /> */}
      <Hadear />
      <Outlet />
      {/* <WhatsappIcon /> */}
      <Footer />
    </>
  );
}

export default MainLayOut
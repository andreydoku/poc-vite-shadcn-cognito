import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'

import { Routes, Route, Link } from 'react-router';
import Home from './Pages/Home.tsx';
import Page1 from './Pages/Page1.tsx';
import Navbar from './Navbar/Navbar.tsx';


createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
	<Navbar />
    <Routes>
        <Route index element={<Home />} />
        <Route path="/page1" element={<Page1 />} />
        {/* <Route path="*" element={<NoMatch />} /> */}
      </Routes>
  </BrowserRouter>,
)

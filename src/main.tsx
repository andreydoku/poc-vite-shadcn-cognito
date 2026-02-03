import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'

import { Routes, Route, Link } from 'react-router';
import Home from './Pages/Home.tsx';
import Page1 from './Pages/Page1.tsx';
import Navbar from './Navbar/Navbar.tsx';
import LoginPage from './Pages/LoginPage.tsx';
import AuthProvider from './providers/AuthProvider.tsx';
import LogoutPage from './Pages/LogoutPage.tsx';
import ProtectedRoute from './providers/ProtectedRoute.tsx';


createRoot(document.getElementById('root')!).render(

	<BrowserRouter>
		<AuthProvider>
			<Navbar />
			<Routes>
				<Route index element={<Home />} />
				
				
				<Route path="/page1" element={<ProtectedRoute><Page1 /></ProtectedRoute>} />
				
				
				<Route path="/login" element={<LoginPage />} />
				<Route path="/logout" element={<LogoutPage />} />
				{/* <Route path="*" element={<NoMatch />} /> */}
			</Routes>
		</AuthProvider>
	</BrowserRouter>

)

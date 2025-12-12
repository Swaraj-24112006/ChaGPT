import { BrowserRouter, Routes, Route,Navigate } from 'react-router-dom'
import React from 'react';
import AuthPage from './AuthPage';
import Chat from './components/Chat.jsx';
import Home from './components/Home.jsx';

const AppRoutes = () => {

    return (
        <BrowserRouter>

            <Routes>
                <Route path="/" element={<Navigate to="/auth" replace />} />

                <Route path="/homepage" element={<Home />} />
                <Route path="/chat" element={<Chat />} />
                <Route path="/auth" element={<AuthPage />} />

            </Routes>

        </BrowserRouter>

    )

}

export default AppRoutes;
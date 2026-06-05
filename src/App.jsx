import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Equipos from './pages/Equipos';
import Solicitudes from './pages/Solicitudes';
import Prestamos from './pages/Prestamos';
import Register from './pages/Register';
import './App.css';

function PrivateRoute({ children }) {
    const { user, loading } = useAuth();
    if (loading) return <div className="loading">Cargando...</div>;
    return user ? children : <Navigate to="/login" />;
}

function Layout({ children }) {
    return <><Navbar />{children}</>;
}

export default function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/equipos" element={<PrivateRoute><Layout><Equipos /></Layout></PrivateRoute>} />
                    <Route path="/solicitudes" element={<PrivateRoute><Layout><Solicitudes /></Layout></PrivateRoute>} />
                    <Route path="/prestamos" element={<PrivateRoute><Layout><Prestamos /></Layout></PrivateRoute>} />
                    <Route path="*" element={<Navigate to="/equipos" />} />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    );
}
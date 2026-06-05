import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
    const { user, logout } = useAuth();
    const { pathname } = useLocation();
    return (
        <nav className="barra-navegacion">
            <div className="marca-nav"><span>🔬 Lab Inventario</span></div>
            <ul className="enlaces-nav">
                <li><Link to="/equipos" className={pathname==='/equipos'?'activo':''}>🔬 Equipos</Link></li>
                <li><Link to="/solicitudes" className={pathname==='/solicitudes'?'activo':''}>📋 Solicitudes</Link></li>
                <li><Link to="/prestamos" className={pathname==='/prestamos'?'activo':''}>📦 Préstamos</Link></li>
            </ul>
            <div className="usuario-nav">
                <span>{user?.name}</span>
                <button className="boton boton-pequeno boton-peligro" onClick={logout}>Salir</button>
            </div>
        </nav>
    );
}
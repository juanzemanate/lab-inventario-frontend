import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async e => {
        e.preventDefault();
        setError('');
        try {
            await login(email, password);
            navigate('/equipos');
        } catch {
            setError('Correo o contraseña incorrectos.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>🔬 Lab Inventario</h1>
                <form onSubmit={handleSubmit}>
                    <div className="grupo-campo">
                        <label>Correo</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                    </div>
                    <div className="grupo-campo">
                        <label>Contraseña</label>
                        <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit" className="boton boton-primario boton-bloque">Iniciar Sesión</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1rem' }}>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
            </div>
        </div>
    );
}
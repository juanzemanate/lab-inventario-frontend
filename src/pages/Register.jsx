import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', password_confirmation: '', tipo: 'estudiante' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async e => {
        e.preventDefault();
        setError('');
        if (form.password !== form.password_confirmation) { setError('Las contraseñas no coinciden.'); return; }
        try {
            await api.post('/register', { name: form.name, email: form.email, password: form.password, role: 'usuario', tipo: form.tipo });
            navigate('/login');
        } catch (err) {
            setError(err.response?.data?.message || 'Error al registrar.');
        }
    };

    return (
        <div className="login-container">
            <div className="login-card">
                <h1>🔬 Registro</h1>
                <form onSubmit={handleSubmit}>
                    {[['name', 'Nombre', 'text'], ['email', 'Correo', 'email'], ['password', 'Contraseña', 'password'], ['password_confirmation', 'Confirmar Contraseña', 'password']].map(([k, l, t]) => (
                        <div className="form-group grupo-campo" key={k}>
                            <label>{l}</label>
                            <input type={t} value={form[k]} onChange={e => setForm({ ...form, [k]: e.target.value })} required />
                        </div>
                    ))}
                    <div className="grupo-campo">
                        <label>Tipo</label>
                        <select value={form.tipo} onChange={e => setForm({ ...form, tipo: e.target.value })}>
                            <option value="estudiante">Estudiante</option>
                            <option value="docente">Docente</option>
                        </select>
                    </div>
                    {error && <p className="error">{error}</p>}
                    <button type="submit" className="boton boton-primario boton-bloque">Registrarse</button>
                </form>
                <p style={{ textAlign: 'center', marginTop: '1rem' }}>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
            </div>
        </div>
    );
}
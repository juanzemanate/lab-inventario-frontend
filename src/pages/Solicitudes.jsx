import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Solicitudes() {
    const [solicitudes, setSolicitudes] = useState([]);
    const [equipos, setEquipos] = useState([]);
    const [form, setForm] = useState({ equipo_id: '', cantidad: '', motivo: '', fecha_solicitud: '', fecha_devolucion: '' });
    const [msg, setMsg] = useState('');
    const [filtroEstado, setFiltroEstado] = useState('');
    const { user } = useAuth();

    const cargar = () => api.get(`/solicitudes?estado=${filtroEstado}`).then(r => setSolicitudes(r.data.data));
    useEffect(() => { cargar(); api.get('/equipos?per_page=100').then(r => setEquipos(r.data.data)); }, [filtroEstado]);

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            await api.post('/solicitudes', form);
            setMsg('Solicitud enviada.');
            setForm({ equipo_id: '', cantidad: '', motivo: '', fecha_solicitud: '', fecha_devolucion: '' });
            cargar();
        } catch (err) { setMsg(err.response?.data?.message || 'Error.'); }
    };

    const aprobar = async id => {
        await api.post(`/solicitudes/${id}/aprobar`);
        setMsg('Aprobada.');
        cargar();
        api.get('/equipos?per_page=100').then(r => setEquipos(r.data.data));
    };
    const rechazar = async id => { await api.post(`/solicitudes/${id}/rechazar`); setMsg('Rechazada.'); cargar(); };

    return (
        <div className="contenedor">
            <div className="tarjeta">
                <h3>📋 Nueva Solicitud</h3>
                {msg && <p className="mensaje">{msg}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="fila-formulario columnas-3">
                        <div className="grupo-campo">
                            <label>Equipo</label>
                            <select value={form.equipo_id} onChange={e => setForm({ ...form, equipo_id: e.target.value })} required>
                                <option value="">Seleccionar...</option>
                                {equipos.map(eq => <option key={eq.id} value={eq.id}>{eq.nombre} (Disponible: {eq.cantidad_disponible})</option>)}
                            </select>
                        </div>
                        <div className="grupo-campo"><label>Cantidad</label><input type="number" min="1" value={form.cantidad} onChange={e => setForm({ ...form, cantidad: e.target.value })} required /></div>
                        <div className="grupo-campo"><label>Motivo</label><input type="text" value={form.motivo} onChange={e => setForm({ ...form, motivo: e.target.value })} required /></div>
                        <div className="grupo-campo"><label>Fecha Solicitud</label><input type="date" value={form.fecha_solicitud} onChange={e => setForm({ ...form, fecha_solicitud: e.target.value })} required /></div>
                        <div className="grupo-campo"><label>Fecha Devolución</label><input type="date" value={form.fecha_devolucion} onChange={e => setForm({ ...form, fecha_devolucion: e.target.value })} required /></div>
                    </div>
                    <div className="grupo-botones"><button type="submit" className="boton boton-primario">➕ Solicitar</button></div>
                </form>
            </div>
            <div className="tarjeta">
                <h3>📋 Solicitudes</h3>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
                    <select className="buscador" style={{ width: '200px', margin: 0 }} value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
                        <option value="">Todos los estados</option>
                        <option value="pendiente">Pendiente</option>
                        <option value="aprobada">Aprobada</option>
                        <option value="rechazada">Rechazada</option>
                    </select>
                </div>
                <div className="envoltura-tabla">
                    <table>
                        <thead><tr><th>Cargo</th><th>Usuario</th><th>Equipo</th><th>Cantidad</th><th>Motivo</th><th>Estado</th><th>Fecha</th>{user?.role === 'admin' && <th>Acciones</th>}</tr></thead>
                        <tbody>
                            {solicitudes.map(s => (
                                <tr key={s.id}>
                                    <td>{s.user?.tipo}</td>
                                    <td>{s.user?.name}</td>
                                    <td>{s.equipo?.nombre}</td>
                                    <td>{s.cantidad}</td>
                                    <td>{s.motivo}</td>
                                    <td><span className={`badge badge-${s.estado}`}>{s.estado}</span></td>
                                    <td>{s.fecha_solicitud}</td>
                                    {user?.role === 'admin' && <td className="acciones">
                                        {s.estado === 'pendiente' && <>
                                            <button className="boton boton-pequeno boton-primario" onClick={() => aprobar(s.id)}>✅</button>
                                            <button className="boton boton-pequeno boton-peligro" onClick={() => rechazar(s.id)}>❌</button>
                                        </>}
                                    </td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
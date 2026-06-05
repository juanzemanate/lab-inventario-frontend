import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Prestamos() {
    const [prestamos, setPrestamos] = useState([]);
    const [msg, setMsg] = useState('');
    const [filtroEstado, setFiltroEstado] = useState('');
    const { user } = useAuth();

    const cargar = () => api.get(`/prestamos?estado=${filtroEstado}`).then(r => setPrestamos(r.data.data));
    useEffect(() => { cargar(); }, [filtroEstado]);

    const devolver = async id => {
        const obs = prompt('Observaciones (opcional):') || '';
        await api.post(`/prestamos/${id}/devolver`, { observaciones: obs });
        setMsg('Devuelto exitosamente.');
        cargar();
    };

    return (
        <div className="contenedor">
            <div className="tarjeta">
                <h3>📦 Historial de Préstamos</h3>
                {msg && <p className="mensaje">{msg}</p>}
                <div style={{display:'flex', gap:'1rem', marginBottom:'1rem'}}>
                    <select className="buscador" style={{width:'200px', margin:0}} value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
                        <option value="">Todos los estados</option>
                        <option value="activo">Activo</option>
                        <option value="devuelto">Devuelto</option>
                        <option value="vencido">Vencido</option>
                    </select>
                </div>
                <div className="envoltura-tabla">
                    <table>
                        <thead><tr><th>Cargo</th><th>Usuario</th><th>Equipo</th><th>Cantidad</th><th>Prestado</th><th>Devolución Esperada</th><th>Devolución Real</th><th>Observaciones</th><th>Estado</th>{user?.role==='admin' && <th>Acciones</th>}</tr></thead>
                        <tbody>
                            {prestamos.map(p => (
                                <tr key={p.id}>
                                    <td>{p.solicitud?.user?.tipo}</td>
                                    <td>{p.solicitud?.user?.name}</td>
                                    <td>{p.solicitud?.equipo?.nombre}</td>
                                    <td>{p.solicitud?.cantidad}</td>
                                    <td>{p.fecha_prestamo}</td>
                                    <td>{p.fecha_devolucion_esperada}</td>
                                    <td>{p.fecha_devolucion_real || '—'}</td>
                                    <td>{p.observaciones || '—'}</td>
                                    <td><span className={`badge badge-${p.estado}`}>{p.estado}</span></td>
                                    {user?.role==='admin' && <td>{(p.estado==='activo' || p.estado==='vencido') && <button className="boton boton-pequeno boton-primario" onClick={() => devolver(p.id)}>↩️ Devolver</button>}</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
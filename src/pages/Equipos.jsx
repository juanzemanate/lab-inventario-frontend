import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Equipos() {
    const [equipos, setEquipos] = useState([]);
    const [form, setForm] = useState({ nombre:'', codigo:'', categoria:'', descripcion:'', cantidad_total:'', cantidad_disponible:'', estado:'disponible' });
    const [editId, setEditId] = useState(null);
    const [search, setSearch] = useState('');
    const [filtroEstado, setFiltroEstado] = useState('');
    const [msg, setMsg] = useState('');
    const { user } = useAuth();

    const cargar = () => api.get(`/equipos?search=${search}&estado=${filtroEstado}`).then(r => setEquipos(r.data.data));
    useEffect(() => { cargar(); }, [search, filtroEstado]);

    const handleSubmit = async e => {
        e.preventDefault();
        try {
            if (editId) await api.put(`/equipos/${editId}`, form);
            else await api.post('/equipos', form);
            setMsg(editId ? 'Equipo actualizado.' : 'Equipo registrado.');
            setForm({ nombre:'', codigo:'', categoria:'', descripcion:'', cantidad_total:'', cantidad_disponible:'', estado:'disponible' });
            setEditId(null);
            cargar();
        } catch(err) { setMsg(err.response?.data?.message || 'Error al guardar.'); }
    };

    const editar = eq => { setForm(eq); setEditId(eq.id); };
    const eliminar = async id => {
        if (!confirm('¿Eliminar equipo?')) return;
        await api.delete(`/equipos/${id}`);
        setMsg('Equipo eliminado.');
        cargar();
    };

    return (
        <div className="contenedor">
            {user?.role === 'admin' && (
            <div className="tarjeta">
                <h3>{editId ? '✏️ Editar Equipo' : '➕ Nuevo Equipo'}</h3>
                {msg && <p className="mensaje">{msg}</p>}
                <form onSubmit={handleSubmit}>
                    <div className="fila-formulario columnas-3">
                        {[['nombre','Nombre','text'],['codigo','Código','text'],['categoria','Categoría','text'],
                          ['cantidad_total','Cantidad Total','number'],['cantidad_disponible','Disponible','number']].map(([k,l,t]) => (
                            <div className="grupo-campo" key={k}>
                                <label>{l}</label>
                                <input type={t} value={form[k]} onChange={e => setForm({...form,[k]:e.target.value})} required />
                            </div>
                        ))}
                        <div className="grupo-campo">
                            <label>Estado</label>
                            <select value={form.estado} onChange={e => setForm({...form, estado:e.target.value})}>
                                <option value="disponible">Disponible</option>
                                <option value="prestado">Prestado</option>
                                <option value="mantenimiento">Mantenimiento</option>
                            </select>
                        </div>
                        <div className="grupo-campo">
                            <label>Descripción</label>
                            <input type="text" value={form.descripcion} onChange={e => setForm({...form, descripcion:e.target.value})} />
                        </div>
                    </div>
                    <div className="grupo-botones">
                        <button type="submit" className="boton boton-primario">{editId ? '💾 Guardar' : '➕ Registrar'}</button>
                        {editId && <button type="button" className="boton boton-secundario" onClick={() => { setEditId(null); setForm({ nombre:'', codigo:'', categoria:'', descripcion:'', cantidad_total:'', cantidad_disponible:'', estado:'disponible' }); }}>✕ Cancelar</button>}
                    </div>
                </form>
            </div>
            )}
            <div className="tarjeta">
                <h3>🔬 Equipos y Materiales</h3>
                <div style={{display:'flex', gap:'1rem', marginBottom:'1rem'}}>
                    <input className="buscador" style={{margin:0}} placeholder="Buscar..." value={search} onChange={e => setSearch(e.target.value)} />
                    <select className="buscador" style={{width:'200px', margin:0}} value={filtroEstado} onChange={e => setFiltroEstado(e.target.value)}>
                        <option value="">Todos los estados</option>
                        <option value="disponible">Disponible</option>
                        <option value="prestado">Prestado</option>
                        <option value="mantenimiento">Mantenimiento</option>
                    </select>
                </div>
                <div className="envoltura-tabla">
                    <table>
                        <thead><tr><th>Código</th><th>Nombre</th><th>Categoría</th><th>Total</th><th>Disponible</th><th>Descripción</th><th>Estado</th>{user?.role === 'admin' && <th>Acciones</th>}</tr></thead>
                        <tbody>
                            {equipos.map(eq => (
                                <tr key={eq.id}>
                                    <td>{eq.codigo}</td>
                                    <td className="texto-resaltado">{eq.nombre}</td>
                                    <td>{eq.categoria}</td>
                                    <td>{eq.cantidad_total}</td>
                                    <td>{eq.cantidad_disponible}</td>
                                    <td>{eq.descripcion || '—'}</td>
                                    <td><span className={`badge badge-${eq.estado}`}>{eq.estado}</span></td>
                                    {user?.role === 'admin' && (
                                    <td className="acciones">
                                        <button className="boton boton-pequeno boton-advertencia" onClick={() => editar(eq)}>✏️</button>
                                        <button className="boton boton-pequeno boton-peligro" onClick={() => eliminar(eq.id)}>🗑️</button>
                                    </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
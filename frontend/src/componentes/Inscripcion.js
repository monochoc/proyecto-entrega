import React, { useEffect, useState } from 'react';
import API_URL from '../config';

export const Inscripcion = () => {
    const [usuarioActivo, setUsuarioActivo] = useState(null);
    const [seleccion, setSeleccion] = useState("");
    const [mensaje, setMensaje] = useState("");
    const [exposiciones, setExposiciones] = useState([]);
    const [inscripcionActual, setInscripcionActual] = useState(null);

    useEffect(() => {
        const usuario = JSON.parse(localStorage.getItem("usuarioActivo"));
        setUsuarioActivo(usuario);

        const cargarDatos = async () => {
            try {
                const resExposiciones = await fetch(`${API_URL}/api/exposiciones`);
                const dataExposiciones = await resExposiciones.json();
                setExposiciones(dataExposiciones.data?.exposiciones || []);

                if (usuario?._id) {
                    const resInscripcion = await fetch(`${API_URL}/api/inscripciones/mia?usuarioId=${usuario._id}`);
                    const dataInscripcion = await resInscripcion.json();
                    const inscripcion = dataInscripcion.data?.inscripcion;

                    if (inscripcion) {
                        setInscripcionActual(inscripcion);
                        setSeleccion(inscripcion.exposicionId?._id || inscripcion.exposicionId);
                        setMensaje("Ya estas inscrito en una exposicion");
                    }
                }
            } catch (error) {
                setMensaje("No se pudo conectar con el backend");
            }
        };

        cargarDatos();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!usuarioActivo?._id) {
            alert("Debes iniciar sesion para inscribirte");
            return;
        }

        if (!seleccion) {
            alert("Debes seleccionar una exposicion");
            return;
        }

        try {
            const respuesta = await fetch(`${API_URL}/api/inscripciones`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuarioId: usuarioActivo._id, exposicionId: seleccion })
            });

            const data = await respuesta.json();

            if (!respuesta.ok) {
                alert(data.message || "No se pudo realizar la inscripcion");
                return;
            }

            setInscripcionActual(data.data.inscripcion);
            setMensaje("Inscripcion realizada correctamente");
        } catch (error) {
            alert("Error de conexion con el backend");
        }
    };

    const eliminarInscripcion = async () => {
        if (!usuarioActivo?._id) return;

        try {
            const respuesta = await fetch(`${API_URL}/api/inscripciones`, {
                method: 'DELETE',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ usuarioId: usuarioActivo._id })
            });

            const data = await respuesta.json();

            if (!respuesta.ok) {
                alert(data.message || "No se pudo eliminar la inscripcion");
                return;
            }

            setInscripcionActual(null);
            setSeleccion("");
            setMensaje("Inscripcion eliminada");
        } catch (error) {
            alert("Error de conexion con el backend");
        }
    };

    if (!usuarioActivo) {
        return (
            <div className="container-principal">
                <h1 className="page-title">Acceso denegado</h1>
                <p>Debes iniciar sesion para ver esta pagina.</p>
            </div>
        );
    }

    return (
        <div className="page-form page-enroll">
            <div className="container-principal">
                <h1 className="page-title">Inscripcion a Exposiciones</h1>
                <h2 className="page-subtitle">Selecciona una exposicion</h2>
                <p className="welcome-user">Usuario activo: <strong>{usuarioActivo.nombre} {usuarioActivo.apellido}</strong></p>

                <div className="form-container">
                    <form onSubmit={handleSubmit}>
                        {exposiciones.map((expo) => (
                            <div className="form-check" key={expo._id}>
                                <input className="form-check-input" type="radio" name="expo" id={expo._id} checked={seleccion === expo._id} onChange={() => setSeleccion(expo._id)} />
                                <label className="form-check-label" htmlFor={expo._id}>
                                    <strong>{expo.fecha}</strong> | {expo.hora} hrs <br />
                                    <strong>Tema:</strong> {expo.tema} <br />
                                    <strong>Expositor:</strong> {expo.expositor} <br />
                                    <strong>Plataforma:</strong> {expo.plataforma}
                                </label>
                            </div>
                        ))}

                        {exposiciones.length === 0 && <p>No hay exposiciones disponibles.</p>}

                        <div className="text-center mb-3">
                            {mensaje && (
                                <span className={mensaje.includes("eliminada") ? "text-danger" : mensaje.includes("Ya estas") ? "text-info" : "text-success"}>{mensaje}</span>
                            )}
                        </div>

                        <div className="text-center">
                            <button type="submit" className="btn btn-primary me-2" disabled={!!inscripcionActual}>Inscribirse</button>
                            <button type="button" className="btn btn-danger" onClick={eliminarInscripcion}>Eliminar inscripcion</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

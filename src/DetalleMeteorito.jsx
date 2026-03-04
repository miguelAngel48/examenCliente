import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export function DetalleMeteorito() {
    const { id } = useParams();
    const [meteorito, setMeteorito] = useState(null);
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const traerHistorialCompleto = async () => {
            try {
                setCargando(true);
                const api_key = 'falta apiKey'
                const res = await fetch(`https://api.nasa.gov/neo/rest/v1/neo/${id}?api_key=${api_key}`);
                const data = await res.json();
                setMeteorito(data);
                setCargando(false);
            } catch (error) {
                console.error(error);
                setCargando(false);
            }
        };

        traerHistorialCompleto();
    }, [id]);

    if (cargando) return <p>Cargando ...</p>;
    if (!meteorito) return <p>No hay datos</p>;

    return (
        <div>
            <Link to="/meteoritos"> Volver al listado</Link>

            <h1>Meteorito: {meteorito.name}</h1>
            <p><b>ID:</b> {meteorito.id}</p>
            <b>Diámetro:</b> {meteorito.estimated_diameter.meters.estimated_diameter_min.toFixed(2)}-{meteorito.estimated_diameter.meters.estimated_diameter_max.toFixed(2)} metros
            <p><b>Peligroso:</b> {meteorito.is_potentially_hazardous_asteroid ? " SÍ" : " NO"}</p>

            <h3>Total de observaciones: {meteorito.close_approach_data.length}</h3>
            <div>
                <ul>
                    {meteorito.close_approach_data.map((obs, index) => (
                        <li key={index}>
                            <b>{obs.close_approach_date}</b>
                            <div>
                                Velocidad: {Number(obs.relative_velocity.kilometers_per_second).toFixed(2)} km/s
                                Distancia: {Number(obs.miss_distance.kilometers).toFixed(2)} km
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
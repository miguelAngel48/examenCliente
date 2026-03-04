import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function Meteoritos() {
    const hoy = new Date().toISOString().split('T')[0];

    const [meteoritos, setMeteoritos] = useState([]);
    const [fechaInicio, setFechaInicio] = useState(hoy);
    const [fechaFinal, setFechaFinal] = useState(hoy);
    const [cargando, setCargando] = useState(true);
    const [unidadDistancia, setUnidadDistancia] = useState("kilometers");
    const [unidadVelocidad, setUnidadVelocidad] = useState("kilometers_per_second");
    const [unidadDiametro, setUnidadDiametro] = useState("meters");

    const traerDatos = async () => {
        setCargando(true);
        const api_key = 'falta apiKey';
        try {
            const res = await fetch(`https://api.nasa.gov/neo/rest/v1/feed?start_date=${fechaInicio}&end_date=${fechaFinal}&api_key=${api_key}`);
            const data = await res.json();

            if (data.near_earth_objects) {
                let listaMeteoritos = [];
                for (let fecha in data.near_earth_objects) {
                    listaMeteoritos = listaMeteoritos.concat(data.near_earth_objects[fecha]);
                }
                setMeteoritos(listaMeteoritos);
            } else {
                setMeteoritos([]);
            }
        } catch (error) {
            console.error(error);
        }
        setCargando(false);
    };

    useEffect(() => {
        traerDatos();
    }, []);

    return (
        <div>
            <Link to="/">Volver</Link>
            <h1>Listado de Meteoritos</h1>

            <div>
                <label>Fecha de inicio </label>
                <input type="date" value={fechaInicio} onChange={(e) => setFechaInicio(e.target.value)} />
                <label> Fecha de fin </label>
                <input type="date" value={fechaFinal} onChange={(e) => setFechaFinal(e.target.value)} />
                <button onClick={traerDatos} style={{ marginLeft: "10px" }}>
                    Buscar Meteoritos
                </button>
            </div>

            <div>
                <label>Distancia:
                    <select value={unidadDistancia} onChange={(e) => setUnidadDistancia(e.target.value)}>
                        <option value="kilometers">Kilómetros</option>
                        <option value="astronomical">AU (Unidades Astronómicas)</option>
                        <option value="lunar">LD (Distancia Lunar)</option>
                        <option value="miles">Millas</option>
                    </select>
                </label>

                <label> Velocidad:
                    <select value={unidadVelocidad} onChange={(e) => setUnidadVelocidad(e.target.value)}>
                        <option value="kilometers_per_second">km/s</option>
                        <option value="kilometers_per_hour">km/h</option>
                        <option value="miles_per_hour">mi/h</option>
                    </select>
                </label>

                <label> Diámetro:
                    <select value={unidadDiametro} onChange={(e) => setUnidadDiametro(e.target.value)}>
                        <option value="meters">Metros</option>
                        <option value="kilometers">Kilómetros</option>
                        <option value="miles">Millas</option>
                        <option value="feet">Pies</option>
                    </select>
                </label>
            </div>

            {cargando ? <p>Cargando...</p> : (
                <table border="1" >
                    <thead>
                        <tr>
                            <th>Nombre</th>
                            <th>Fecha</th>
                            <th>Peligroso</th>
                            <th>Distancia</th>
                            <th>Velocidad</th>
                            <th>Diámetro</th>
                        </tr>
                    </thead>
                    <tbody>
                        {meteoritos.map(meteoro => (
                            <tr key={meteoro.id}>
                                <td>
                                    <Link to={`/meteoritos/${meteoro.id}`} state={{ meteorito: meteoro }}>
                                        {meteoro.name}
                                    </Link>
                                </td>
                                <td>{meteoro.close_approach_data[0].close_approach_date_full}</td>
                                <td>{meteoro.is_potentially_hazardous_asteroid ? "SÍ" : "NO"}</td>
                                <td>
                                    {Number(meteoro.close_approach_data[0].miss_distance[unidadDistancia]).toFixed(2)} {unidadDistancia}
                                </td>
                                <td>
                                    {Number(meteoro.close_approach_data[0].relative_velocity[unidadVelocidad]).toFixed(2)} {unidadVelocidad}
                                </td>
                                <td>
                                    {Number(meteoro.estimated_diameter[unidadDiametro].estimated_diameter_min).toFixed(2) + "-" +
                                        Number(meteoro.estimated_diameter[unidadDiametro].estimated_diameter_max).toFixed(2)} {unidadDiametro}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
}
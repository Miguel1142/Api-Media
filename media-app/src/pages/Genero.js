import React, { useEffect, useState } from "react";
import {
  getGeneros,
  crearGenero,
  eliminarGenero,
  actualizarGenero
} from "../services/genero.service";

const Genero = () => {

  const [generos, setGeneros] = useState([]);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  const [editando, setEditando] = useState(false);
  const [idGenero, setIdGenero] = useState(null);

  // Cargar géneros
  const cargarGeneros = async () => {
    const res = await getGeneros();
    setGeneros(res.data);
  };

  useEffect(() => {
    cargarGeneros();
  }, []);

  // Guardar género
  const guardarGenero = async () => {

    const data = {
      name: name,
      description: description,
      status: true
    };

    await crearGenero(data);

    limpiarFormulario();
    cargarGeneros();
  };

  // Eliminar género
  const borrarGenero = async (id) => {

    await eliminarGenero(id);

    cargarGeneros();
  };

  // Activar modo edición
  const editarGenero = (genero) => {

    setEditando(true);
    setIdGenero(genero._id);

    setName(genero.name);
    setDescription(genero.description);
  };

  // Actualizar género
  const actualizar = async () => {

    const data = {
      name: name,
      description: description,
      status: true
    };

    await actualizarGenero(idGenero, data);

    limpiarFormulario();
    cargarGeneros();
  };

  const limpiarFormulario = () => {
    setName("");
    setDescription("");
    setEditando(false);
    setIdGenero(null);
  };

  return (
    <div className="container mt-4">

      <h2>Gestión de Géneros</h2>

      {/* FORMULARIO */}
      <div className="card p-3 mb-4">

        <div className="mb-3">
          <label>Nombre</label>
          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e)=>setName(e.target.value)}
          />
        </div>

        <div className="mb-3">
          <label>Descripción</label>
          <input
            type="text"
            className="form-control"
            value={description}
            onChange={(e)=>setDescription(e.target.value)}
          />
        </div>

        {editando ? (

          <button
            className="btn btn-warning"
            onClick={actualizar}
          >
            Actualizar
          </button>

        ) : (

          <button
            className="btn btn-success"
            onClick={guardarGenero}
          >
            Guardar
          </button>

        )}

      </div>

      {/* TABLA */}
      <table className="table table-bordered">

        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Acciones</th>
          </tr>
        </thead>

        <tbody>

          {generos.map((g)=>(
            <tr key={g._id}>

              <td>{g.name}</td>
              <td>{g.description}</td>

              <td>

                <button
                  className="btn btn-warning me-2"
                  onClick={()=>editarGenero(g)}
                >
                  Editar
                </button>

                <button
                  className="btn btn-danger"
                  onClick={()=>borrarGenero(g._id)}
                >
                  Eliminar
                </button>

              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
};

export default Genero;
import dotenv from "dotenv";
dotenv.config();
//----------------------------------
import express from "express";

const servidor = express();

servidor.use(express.json());

servidor.get("/tareas", (peticion,respuesta) => {
    respuesta.send("get");
});

servidor.post("/tareas/nueva", (peticion,respuesta) => {
    respuesta.send("post");
});

servidor.delete("/tareas/borrar/:id", (peticion,respuesta) => {
    respuesta.send("delete " + peticion.params.id);
});

servidor.put("/tareas/actualizar/texto/:id", (peticion,respuesta) => {
    respuesta.send("put texto" + peticion.params.id);
});

servidor.put("/tareas/actualizar/estado/:id", (peticion,respuesta) => {
    respuesta.send("put estado" + peticion.params.id);
});

servidor.use((peticion,respuesta) => {
    respuesta.status(404);
    respuesta.json({ error : "recurso no encontrado"});
});

servidor.listen(process.env.PORT);


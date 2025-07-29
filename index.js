//import dotenv from "dotenv";
//dotenv.config();
//----------------------------------
import express from "express";
import cors from "cors";
import {crearTarea, leerTareas, borrarTarea, editarEstado, editarTexto} from "./datos.js"

const servidor = express();

servidor.use(cors());

servidor.use(express.json());

//BORRAR LUEGO
servidor.use((peticion,respuesta,siguiente) => {
    peticion.usuario = 1;
    siguiente();
})
//BL

servidor.get("/tareas", async (peticion,respuesta) => {
    try{

        let tareas = await leerTareas(peticion.usuario);

        respuesta.json(tareas);

    }catch(error){

        respuesta.status(500);

        respuesta.json({ error: "error en el servidor" });

    }
});

servidor.post("/tareas/nueva", async (peticion,respuesta, siguiente) => {

    let {tarea} = peticion.body;

    if(tarea == undefined || tarea.toString().trim() == ""){
        return siguiente(true);
    }
    try{

        let id = await crearTarea(tarea,peticion.usuario);

        respuesta.json({id});

    }catch(error){

        respuesta.status(500);

        respuesta.json({ error: "error en el servidor" });

    }


});

servidor.delete("/tareas/borrar/:id", async (peticion,respuesta, siguiente) => {

    let id = Number(peticion.params.id);

    if(!id){
        return siguiente();
    }
    

    try{
        let cantidad = await borrarTarea(id);
        
        if(!cantidad){
            return siguiente();
        }

        respuesta.sendStatus(204);
        
    }catch(error){

    respuesta.status(500);

    respuesta.json({ error: "error en el servidor"});
    }
});

servidor.put("/tareas/actualizar/texto/:id", async (peticion,respuesta, siguiente) => {
    
    let id = Number(peticion.params.id);

    if(!id){
        return siguiente();
    }
    let {tarea} = peticion.body;

    if(tarea == undefined || tarea.toString().trim() == ""){
        return siguiente(true);
    }

    try{
        let cantidad = await editarTexto(tarea,id);

        if(!cantidad){
            return siguiente();
        }

        respuesta.sendStatus(204);
        
    }catch(error){

    respuesta.status(500);

    respuesta.json({ error: "error en el servidor"});
    }
});


servidor.put("/tareas/actualizar/estado/:id", async (peticion,respuesta, siguiente) => {

    let id = Number(peticion.params.id);

    if(!id){
        return siguiente();
    }

    try{
        let cantidad = await editarEstado(id);

        if(!cantidad){
            return siguiente();
        }

        respuesta.sendStatus(204);
        
    }catch(error){

    respuesta.status(500);

    respuesta.json({ error: "error en el servidor"});
    }
});

servidor.use((error,peticion,respuesta,siguiente) => {
    respuesta.status(400);
    respuesta.json({error : "error en la petición" });
});

servidor.use((peticion,respuesta) => {
    respuesta.status(404);
    respuesta.json({ error : "recurso no encontrado"});
});

servidor.listen(process.env.PORT);


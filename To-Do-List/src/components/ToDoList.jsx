import React from "react";
import { FaRegTrashAlt } from "react-icons/fa";
import { GrUpdate } from "react-icons/gr";

export default function ToDoListComponent({ tarea, toggleComplete, eliminarTarea }) {
  return (
    <div className="flex items-center justify-between gap-3 mb-2 p-3 shadow-md rounded">
      <span className={`${tarea.completada ? 'line-through text-green-300' : 'text-black-600'}`}>{tarea.texto}</span>

      <input type="checkbox" onChange={() => toggleComplete(tarea.id)} className="cursor-pointer w-5 h-5"/>
      <button onClick={() => eliminarTarea(tarea.id)} className="text-red-500 hover:text-red-700">
        <FaRegTrashAlt />
      </button>
    </div>
  );
}
import React, {useState} from "react"; 
import ToDoListComponent from "./components/ToDoList";

export default function ToDoList() {
  const [tareas, setTareas] = useState([]);
  const [input, setInput] = useState("");

  const agregarTareas = () => {
    if (input.trim()) {
      setTareas([
        ...tareas,
        {
          id: Date.now(),
          texto: input.trim(),
          completada: false,
        },
      ]);
    }
    setInput("");
  };

  const toggleComplete = (id) => {
    setTareas(
      tareas.map((tarea) =>
        tarea.id === id ? { ...tarea, completada: !tarea.completada } : tarea
      )
    );
  };

  const eliminarTarea = (id) => {
    setTareas(tareas.filter(tarea => tarea.id !== id));
  }

  console.log(tareas)

  return (
    <div className="max-w-md mx-auto mt-10">
      <h1 className="text-3xl font-bold mb-5 text-center">Mi Lista de Tareas React</h1>
      <div className="flex gap-3 mb-4">
        <input
        type="text"
        placeholder="Nueva tarea"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 shadow-md border p-3 rounded"
      />
        <button onClick={agregarTareas} className="bg-blue-500 text-white p-2 rounded">
          Agregar
        </button>
      </div>

      <div>
        {tareas.map((tarea) => (
          <ToDoListComponent
            key={tarea.id}
            tarea={tarea}
            toggleComplete={() => toggleComplete(tarea.id)}
            eliminarTarea={eliminarTarea} 
          />
        ))}
      </div>
    </div>
  );
}
import { useState } from "react";
import Tarefas from "./components/tarefas";

function App() {
  
  const [tasks, setTasks] = useState([{
    id: 1,
    title: "Estudar arquitetura de sistemas",
    description: "Estudar arquitetura de sistemas",
    isCompleted: false
  },
  {
    id: 2,
    title: "Estudar engenharia de sistemas",
    description: "Estudar engenharia de sistemas",
    isCompleted: true
  },
  {
    id: 3,
    title: "Estudar programação",
    description: "Estudar Java",
    isCompleted: false
  }
])
  
  return (
    <div className="w-screen h-screen bg-slate-100 flex justify-center p-6">
      <div className="w-[500px] justify-center">
        <h1 className="text-pink-900 font-bold text-2xl font-cause text-center">Gerenciador de tarefas</h1>
        <Tarefas tarefas =  {tasks} />
      </div>
    </div>
  );
}

export default App;

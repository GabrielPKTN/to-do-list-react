import { ChevronRightIcon } from "lucide-react";

function Tarefas(props) {
    console.log(props)
    return (
        <ul className="space-y-4 p-6 bg-amber-50 rounded-md shadow">
            {props.tarefas.map((task) => (
                <li key={task.id} className="flex flex-row space-x-4">
                    <button className="bg-amber-200 w-full text-pink-900 font-cause p-2 rounded-md font-medium">{task.title}</button>
                    <button className="bg-amber-200  text-pink-900 font-cause px-2 rounded-md font-medium">
                        <ChevronRightIcon/>
                    </button>
                </li>
            ))}
        </ul>

    );
    
}

export default Tarefas;

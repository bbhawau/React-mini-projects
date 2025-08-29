const Task = (props) => {
    return (<div className="w-full max-md:flex-col bg-white flex justify-between rounded-lg min-md:py-5 max-md:py-2 px-2 mb-5">
        <h1 className="text-lg">{props.taskName}</h1>
        <div>
        <button onClick={() => props.completeTask(props.id)} className={`rounded-md px-3 py-1 text-white mr-3 ${
            props.isCompleted ? "bg-green-500" : "bg-red-500"
          }`}>{props.isCompleted ? "Mark incomplete" : "Mark complete"}</button>
          <button onClick={() => props.deleteTask(props.id)} className="bg-red-500 rounded-md w-10">x</button>
          </div>
    </div>);
}
export default Task;
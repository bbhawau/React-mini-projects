import { useState } from 'react';
import Task from './Task';
const TodoApp = () => {
  const [todoList, setTodoList] = useState([]);
  const [addTask, setAddTask] = useState("");

  const handleTask = (event) => {
    setAddTask(event.target.value);
  }
  const addNewTask = () => {
    if (addTask.trim() === "") return;
    const task = {
      id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
      taskName: addTask,
      isCompleted: false,
    }
    setTodoList([...todoList, task]);
    setAddTask("");
  };
  const deleteTask = (id) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };
  const completeTask = (id) => {
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, isCompleted: !task.isCompleted } : task
      )
    );
  };

  return (
    <div className=' w-full flex flex-col items-center justify-center bg-green-200 py-5'>
      <h1 className='text-green-800'>TODO APP</h1>
      <div className='w-3/5 flex flex-row max-md:flex-col items-center justify-center min-md:mb-10 max-md:mb-5'>
        <input className='taskInput w-1/2 max-md:w-full h-12 border-[2px] border-green-200 rounded-2xl py-1 px-2 min-md:mr-2 max-md:mb-3 bg-white' placeholder='Add a new task' value={addTask} onChange={handleTask} />
        <button className='addTaskButton h-10 max-md:w-full bg-green-500 py-1 px-3 rounded-md border-black text-white outline-none focus:outline-none focus:ring-0' onClick={addNewTask}>Add task</button>
      </div>
      <div className='list w-3/5 max-md:w-4/5 '>
        {todoList.length === 0 ? (
          <p className="text-gray-500 text-center">No tasks yet 🚀</p>
        ) : (
          todoList.map((task) => {
            return <Task taskName={task.taskName} id={task.id} deleteTask={deleteTask} isCompleted={task.isCompleted} completeTask={completeTask} />
          })
        )}
      </div>
    </div>
  )
}
export default TodoApp;
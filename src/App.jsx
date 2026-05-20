import React, { useEffect } from 'react'
import {createBrowserRouter, RouterProvider} from 'react-router-dom'
import { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPen } from "@fortawesome/free-solid-svg-icons";import { useRef } from 'react';
import { faPenToSquare } from "@fortawesome/free-solid-svg-icons";
import { faTrashArrowUp } from "@fortawesome/free-solid-svg-icons"; 

function App() {
  let [todo,setTodo] = useState("");
  let [todos,setTodos] = useState([]);
  let [edit,setEdit] = useState("");
  let [index,setIndex] = useState();
  let [show,setShow] = useState();


  useEffect(() => {
    setTodos(JSON.parse(localStorage.getItem("lists")) || []);
  },[])

  let submitHandle = (e) =>{
    e.preventDefault()
    if(todo.trim() === "") return;
    let flagTodo = {
      text: todo,
      completed: false
    }
    let newTodos = [...todos,flagTodo]
    setTodos(newTodos)
    localStorage.setItem("lists",JSON.stringify(newTodos))
    setTodo("");
  }

  let onChange = (e) =>{
    setTodo(e.target.value)
  }

  let onEdit = (e) => {
    setEdit(e.target.value)
  }
 
  let deleteTask = (index) => {
    let newTodos = [...todos];
    newTodos.splice(index,1);
    setTodos(newTodos)
    localStorage.setItem("lists",JSON.stringify(newTodos))
  }

  let changeToggle = (index) => {
   let newTodos = todos.map((task,i) => {
      if(i === index){
        return {...task, completed: !task.completed}
      }else{
        return task;
      }
    })
    setTodos(newTodos)
    localStorage.setItem("lists",JSON.stringify(newTodos))
  }

  const inputRef = useRef(null);
  let updateText = (index) => {
    inputRef.current.focus();
    setIndex(index)
    setShow(true)
    
  }

  useEffect(() => {
  if (show && inputRef.current) {
    inputRef.current.focus();
    inputRef.current.setSelectionRange(
      inputRef.current.value.length,
      inputRef.current.value.length
    );}}, [show]);


  let editSubmit = () => {
    if(edit.trim() === "") return;
    let newTodos = todos.map((task,i) => {
      if(i === index){
        return {...task , text: edit}
      }else{
        return task;
      }
    })
    setTodos(newTodos)
    localStorage.setItem("lists",JSON.stringify(newTodos))
    setEdit("")
    setShow(false)
  }

  return (
  <div className="min-h-screen w-full bg-gradient-to-br from-blue-950 via-slate-900 to-blue-900 flex justify-center items-start p-2 sm:p-4">
  <div className="w-full max-w-md bg-slate-800/80 rounded-2xl shadow-xl p-4 sm:p-6 mt-6 sm:mt-10">
    <h1 className="text-white font-bold text-xl sm:text-2xl text-center mb-3 sm:mb-4">
      My To-Do List
    </h1>

    {/* Add Task */}
    <form onSubmit={submitHandle} className={show ? "hidden" : "flex gap-2"}>
      <input
        onChange={onChange}
        type="text"
        value={todo}
        placeholder="Enter new task..."
        className="flex-1 bg-slate-700 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
      />
      <button className="bg-blue-600 hover:bg-blue-700 text-white rounded px-3 sm:px-4 py-2 font-semibold text-sm sm:text-base">
        Add
      </button>
    </form>

    {/* Edit Task */}
    <div className={show ? "flex gap-2 mt-2" : "hidden"}>
      <input
        ref={inputRef}
        onChange={onEdit}
        type="text"
        value={edit}
        className="flex-1 bg-slate-700 text-white rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm sm:text-base"
      />
      <button
        onClick={editSubmit}
        className="bg-green-600 hover:bg-green-700 text-white rounded px-3 sm:px-4 py-2 font-semibold text-sm sm:text-base"
      >
        Save
      </button>
    </div>

    {/* Task List */}
    <div className="mt-4 space-y-3">
      {todos.map((task, index) => (
        <div
          key={index}
          className="flex items-center justify-between bg-slate-700 rounded-xl px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => changeToggle(index)}
              className="accent-blue-500 w-4 h-4"
            />
            <p
              className={
                task.completed
                  ? "line-through text-gray-400 text-base"
                  : "text-white text-base"
              }
            >
              {task.text}
            </p>
          </div>
          <div className="flex gap-3 text-xl">
            <FontAwesomeIcon
              onClick={() => updateText(index)}
              icon={faPenToSquare}
              className="text-blue-400 hover:text-blue-500 cursor-pointer"
            />
            <FontAwesomeIcon
              onClick={() => deleteTask(index)}
              icon={faTrashArrowUp}
              className="text-red-400 hover:text-red-500 cursor-pointer"
            />
          </div>
        </div>
      ))}
    </div>
  </div>
</div>


  )
}

export default App
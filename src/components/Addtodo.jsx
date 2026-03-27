import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addtodo, removetodo, editTodo } from "../features/todoSlice";
import { FiTrash2, FiPlus, FiEdit3, FiCheck, FiX, FiLayers } from "react-icons/fi";

export default function ProfessionalTodo() {
  const [input, setInput] = useState("");
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const todos = useSelector((state) => state.todo.todos);
  const dispatch = useDispatch();

  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    dispatch(addtodo(input.trim()));
    setInput("");
  };

  const handleSaveEdit = (id) => {
    if (!editText.trim()) return;
    dispatch(editTodo({ id, text: editText.trim() }));
    setEditId(null);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-lg bg-white border border-gray-100 shadow-[0_20px_50px_rgba(0,0,1,1.02)] rounded-[32px] overflow-hidden">

        {/* Top Header Section */}
        <div className="px-8 pt-8 pb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="bg-indigo-600 p-2 rounded-xl shadow-lg shadow-indigo-200">
              <FiLayers className="text-white text-xl" />
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Workspace</h1>
          </div>
          <p className="text-gray-600 text-sm font-medium">Keep track of your daily flow.</p>
        </div>

        {/* Input Section */}
        <div className="px-8 pb-4">
          <form onSubmit={handleAddTodo} className="relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your next task..."
              className="w-full bg-gray-50 border-none rounded-2xl px-5 py-4 pr-14 text-gray-700 placeholder-gray-300 focus:ring-2 focus:ring-indigo-500/20 focus:bg-gray-100 transition-all outline-none"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-indigo-600 hover:bg-indigo-700 text-white p-2.5 rounded-xl transition-all active:scale-90"
            >
              <FiPlus size={20} />
            </button>
          </form>
        </div>

        {/* List Section */}
        <div className="px-8 pb-8">
          <div className="h-[400px] overflow-y-auto pr-2 custom-scrollbar">
            {todos.length > 0 ? (
              <div className="space-y-3">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className="group flex items-center justify-between p-4 bg-white border border-gray-100 rounded-2xl hover:border-indigo-100 hover:shadow-sm transition-all"
                  >
                    {editId === todo.id ? (
                      <div className="flex flex-1 items-center gap-2">
                        <input
                          type="text"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="flex-1 bg-transparent border-b-2 border-indigo-500 py-1 outline-none text-gray-700"
                          autoFocus
                        />
                        <button onClick={() => handleSaveEdit(todo.id)} className="text-green-500 p-1"><FiCheck /></button>
                        <button onClick={() => setEditId(null)} className="text-gray-400 p-1"><FiX /></button>
                      </div>
                    ) : (
                      <>
                        <span className="text-gray-600 font-medium leading-relaxed truncate pr-4">
                          {todo.text}
                        </span>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => { setEditId(todo.id); setEditText(todo.text); }}
                            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
                          >
                            <FiEdit3 size={16} />
                          </button>
                          <button
                            onClick={() => dispatch(removetodo(todo.id))}
                            className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                          >
                            <FiTrash2 size={16} />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                  <FiCheck className="text-gray-200 text-2xl" />
                </div>
                <p className="text-gray-400 text-sm">All caught up!<br />Enjoy your day.</p>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Footer */}
        {todos.length > 0 && (
          <div className="px-8 py-4 bg-gray-50/50 border-t border-gray-100 flex justify-between items-center">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              {todos.length} {todos.length === 1 ? 'Task' : 'Tasks'} Remaining
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import TodoForm from "./TodoForm";
import TodoItem from "./TodoItem";
import { useSelector } from "react-redux";

export default function Todo() {
    const todos = useSelector((state) => state.todo.todos); // sahi selector
    const refCount = useRef(0)
    useEffect(() => {
        if (refCount.current) {
            localStorage.setItem('todos', JSON.stringify(todos))
        }
        refCount.current = 1
    }, [todos])

    return (
        <>
            <div className="bg-[#172842] w-full min-h-screen py-8">
                <div className="w-full max-w-2xl mx-auto shadow-md rousetTodes nded-lg px-4 py-3 text-white">
                    <h1 className="text-2xl font-bold text-center mb-8 mt-2">
                        Manage Your Todos
                    </h1>
                    <div className="mb-4">
                        <TodoForm />
                    </div>
                    <div className="flex flex-wrap gap-y-3">
                        {todos.map((todo) => (
                            <TodoItem key={todo.id} todo={todo} />
                        ))}
                        {todos.length === 0 && (
                            <div className="w-full text-center text-gray-400">
                                No todos available. Please add some!
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}
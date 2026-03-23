import { Component } from 'solid-js'
import { useTodos } from './hooks/useTodos'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'
import './styles/App.css'

const App: Component = () => {
  const { todos, createTodo, toggleTodo, deleteTodo } = useTodos()

  return (
    <div class="app">
      <header class="app-header">
        <h1>SolidJS Todo App</h1>
        <p class="app-subtitle">Full Stack with Hono API</p>
      </header>
      
      <main class="app-main">
        <TodoForm onSubmit={createTodo} loading={todos.loading} />
        <TodoList 
          todos={todos()} 
          onToggle={toggleTodo} 
          onDelete={deleteTodo} 
        />
      </main>
      
      <footer class="app-footer">
        <p>Built with SolidJS + Hono</p>
      </footer>
    </div>
  )
}

export default App
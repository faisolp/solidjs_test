let todos = [
  {
    id: 1,
    text: 'Learn SolidJS',
    completed: false,
    createdAt: new Date().toISOString()
  },
  {
    id: 2,
    text: 'Build full stack app',
    completed: false,
    createdAt: new Date().toISOString()
  }
]

let nextId = 3

export const todosStore = {
  getAll: () => todos,
  
  getById: (id: number) => todos.find(todo => todo.id === id),
  
  create: (text: string) => {
    const todo = {
      id: nextId++,
      text,
      completed: false,
      createdAt: new Date().toISOString()
    }
    todos.push(todo)
    return todo
  },
  
  update: (id: number, updates: Partial<{ text: string; completed: boolean }>) => {
    const index = todos.findIndex(todo => todo.id === id)
    if (index !== -1) {
      todos[index] = { ...todos[index], ...updates }
      return todos[index]
    }
    return null
  },
  
  delete: (id: number) => {
    const index = todos.findIndex(todo => todo.id === id)
    if (index !== -1) {
      const deleted = todos.splice(index, 1)[0]
      return deleted
    }
    return null
  },
  
  clear: () => {
    todos = []
    nextId = 1
  }
}
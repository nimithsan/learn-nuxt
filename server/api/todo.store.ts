export type Todo = {
  id: number
  title: string
  completed: boolean
}

const todos: Todo[] = [

]

let nextId = 4

export function getTodos() {
  return todos
}

export function addTodo(title: string) {
    const todo: Todo = { id: nextId++, title, completed: false }
    todos.push(todo)
    return todo
}


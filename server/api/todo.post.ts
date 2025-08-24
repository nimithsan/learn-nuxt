import { addTodo } from "./todo.store"

export default defineEventHandler(async (event) => {
    const body = await readBody(event)
    const title = body?.title
    if (!title || typeof title !== 'string') {
        setResponseStatus(event, 422)
        return { error: 'title is required' }
    }
    const todo = addTodo(title)
    return todo
})

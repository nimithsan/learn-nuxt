import { getTodos } from './todo.store'
export default defineEventHandler(async (event) => {
    return getTodos()
})

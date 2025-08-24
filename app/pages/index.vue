<script setup lang="ts">
const title = ref('')
const { data: todos, refresh } = await useFetch('/api/todo')

async function add() {
  if (!title.value.trim()) return
  await $fetch('/api/todo', {
    method: 'POST',
    body: { title: title.value }
  })
  title.value = ''
  await refresh()
}
</script>

<template>
  <div class="text-2xl font-bold text-red-500">HELLO WORLD</div>
  <form @submit.prevent="add" class="">
    <!-- style the input -->
    <input v-model="title" placeholder="New todo title" class="border border-gray-300 p-2 rounded" />
    <button type="submit" class="bg-blue-500 text-white p-2 rounded">Add</button>
  </form>

  <ul>
    <li v-for="todo in todos" :key="todo.id">
      {{ todo.title }} - {{ todo.completed ? 'Completed' : 'Pending' }}
    </li>
  </ul>
</template>

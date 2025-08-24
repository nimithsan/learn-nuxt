<script setup lang="ts">
    const email = ref('')
    const password = ref('')

    async function login() {
        console.log(`Logging in with auth ! email : ${email.value}, password : ${password.value}`)
    }
</script>

<template>
    <form @submit.prevent="login">
        <div class="container">
            <div class="flex flex-col gap-4">
                <input v-model="email" type="email" placeholder="Email" required />
                <input v-model="password" type="password" placeholder="Password" required />
                <button type="submit">Login</button>
            </div>
        </div>

    </form>
</template>
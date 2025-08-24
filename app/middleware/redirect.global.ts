export default defineNuxtRouteMiddleware((to) => {
  // Redirect only when visiting root
  if (to.path === '/') {
    return navigateTo('/login')
  }
})

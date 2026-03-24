import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import './assets/style.css'

// Import all plugins
import {
  vuetify,
  i18n,
  defineAbilitiesFor,
  caslPlugin,
  validationPlugin,
  chartsPlugin,
  prismPlugin
} from './plugins'

import { toastPlugin } from './plugins/toast'

import { useAuthStore } from './stores/auth'
import 'vue3-toastify/dist/index.css'

// FontAwesome
import { library } from '@fortawesome/fontawesome-svg-core'
import { fas } from '@fortawesome/free-solid-svg-icons'
import { far } from '@fortawesome/free-regular-svg-icons'
import { fab } from '@fortawesome/free-brands-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'

// Load web fonts
import WebFont from 'webfontloader'

// Initialize logging
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('🚀 ERP KAY FRONTEND INITIALIZING')
console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
console.log('📍 Check localStorage:', {
  token: localStorage.getItem('token') ? `✅ (${localStorage.getItem('token').length} chars)` : '❌ NONE',
  user: localStorage.getItem('user') ? '✅' : '❌ NONE'
})

// Initialize web fonts
WebFont.load({
  google: {
    families: ['Roboto:300,400,500,700']
  },
  custom: {
    families: ['Material Design Icons'],
    urls: ['https://cdn.jsdelivr.net/npm/@mdi/font@latest/css/materialdesignicons.min.css']
  }
})

// Setup FontAwesome
library.add(fas, far, fab)

// Create app instance
const app = createApp(App)

// Setup Pinia (state management)
const pinia = createPinia()
app.use(pinia)

// Setup Vue Router
app.use(router)

// Setup Vuetify (UI Framework)
app.use(vuetify)

// Setup Vue i18n (internationalization)
app.use(i18n)

// Setup Toast notifications
app.use(toastPlugin)

const authStore = useAuthStore()
const ability = defineAbilitiesFor(authStore.user)
app.use(caslPlugin, ability)

// Setup FontAwesome
app.component('FontAwesomeIcon', FontAwesomeIcon)

// Setup validation
app.use(validationPlugin)

// Setup charts
app.use(chartsPlugin)

// Setup Prism (code highlighting)
app.use(prismPlugin)

// Global error handler
app.config.errorHandler = (err, instance, info) => {
  console.error('🔴 Global error:', {
    error: err.message,
    stack: err.stack,
    componentInfo: info,
    timestamp: new Date().toISOString()
  })
}

// Mount app
app.mount('#app')

console.log('✅ App mounted successfully')

// Import API debugger in development
if (import.meta.env.DEV) {
  import('./utils/apiDebugger').then(() => {
    console.log('🔧 API Debugger loaded! Use window.testAPI')
    console.log('Available commands:')
    console.log('  - window.testAPI.testLogin(username, password)')
    console.log('  - window.testAPI.testEmployees()')
    console.log('  - window.testAPI.testContractTypes()')
    console.log('  - window.testAPI.checkAuth()')
    console.log('  - window.testAPI.clearAuth()')
  }).catch(err => console.warn('API Debugger not available:', err))
}

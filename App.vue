<template>
  <div id="app" class="app-container">
    <template v-if="authStore.isAuthenticated">
      <nav class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
        <div class="navbar__scanline"></div>

        <!-- Brand -->
        <div class="navbar__brand">
          <div class="brand-icon">
            <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect x="2" y="2" width="12" height="12" rx="2" fill="currentColor" opacity="0.9"/>
              <rect x="18" y="2" width="12" height="12" rx="2" fill="currentColor" opacity="0.5"/>
              <rect x="2" y="18" width="12" height="12" rx="2" fill="currentColor" opacity="0.5"/>
              <rect x="18" y="18" width="12" height="12" rx="2" fill="currentColor" opacity="0.9"/>
            </svg>
          </div>
          <div class="brand-text">
            <span class="brand-name">ERP<span class="brand-accent">KAY</span></span>
            <span class="brand-sub">SYSTEM</span>
          </div>
        </div>

        <!-- Nav links -->
        <div class="navbar__links" :class="{ 'is-open': mobileOpen }">
          <router-link
            v-for="item in navItems"
            :key="item.path"
            :to="item.path"
            class="nav-item"
            @click="mobileOpen = false"
          >
            <span class="nav-item__icon" v-html="item.icon"></span>
            <span class="nav-item__label">{{ item.label }}</span>
          </router-link>
        </div>

        <!-- Mobile toggle -->
        <button class="navbar__toggle" @click="mobileOpen = !mobileOpen" aria-label="Toggle menu">
          <span class="toggle-bar" :class="{ 'open': mobileOpen }"></span>
        </button>

        <!-- Actions: theme toggle + user + logout -->
        <div class="navbar__actions">
          <!-- ★ THEME TOGGLE ★ -->
          <button
            class="theme-toggle"
            @click="handleThemeToggle"
            :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
            :aria-label="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'"
          >
            <div class="theme-toggle__track">
              <div class="theme-toggle__knob">
                <!-- Moon (dark mode) -->
                <span class="theme-toggle__moon">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="none">
                    <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
                  </svg>
                </span>
                <!-- Sun (light mode) -->
                <span class="theme-toggle__sun">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round">
                    <circle cx="12" cy="12" r="4"/>
                    <line x1="12" y1="2" x2="12" y2="4"/>
                    <line x1="12" y1="20" x2="12" y2="22"/>
                    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
                    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
                    <line x1="2" y1="12" x2="4" y2="12"/>
                    <line x1="20" y1="12" x2="22" y2="12"/>
                    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
                    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
                  </svg>
                </span>
              </div>
            </div>
            <span class="theme-toggle__label">{{ theme === 'dark' ? 'Dark' : 'Light' }}</span>
          </button>

          <!-- User pill -->
          <div class="user-pill" v-if="authStore.user">
            <div class="user-avatar">
              {{ (authStore.user.username || authStore.user.login || 'U')[0].toUpperCase() }}
            </div>
            <span class="user-name">{{ authStore.user.username || authStore.user.login }}</span>
          </div>

          <!-- Logout -->
          <button @click="logout" class="btn-logout">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </nav>
    </template>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="page" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from './stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()
const isScrolled = ref(false)
const mobileOpen = ref(false)

/* ── Theme ─────────────────────────────────────────── */
const STORAGE_KEY = 'erp-kay-theme'
const theme = ref('dark')

const applyTheme = (t) => {
  // Add transition class for smooth switch
  document.documentElement.classList.add('theme-transitioning')
  document.documentElement.setAttribute('data-theme', t)
  localStorage.setItem(STORAGE_KEY, t)
  setTimeout(() => document.documentElement.classList.remove('theme-transitioning'), 450)
}

const handleThemeToggle = () => {
  theme.value = theme.value === 'dark' ? 'light' : 'dark'
  applyTheme(theme.value)
}

const handleScroll = () => { isScrolled.value = window.scrollY > 20 }

const handleStorageChange = (e) => {
  console.log('[App] Storage event:', e.key)
  if (e.key === 'token') {
    const newToken = localStorage.getItem('token')
    if (!newToken && authStore.token) {
      console.log('[App] ⚠️ Token was cleared - logging out')
      authStore.logout()
      router.push('/login')
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  window.addEventListener('storage', handleStorageChange)
  
  const saved = localStorage.getItem(STORAGE_KEY)
  const preferred = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
  theme.value = saved || preferred
  document.documentElement.setAttribute('data-theme', theme.value)
  
  console.log('[App] ✅ Mounted - Auth check:', {
    isAuthenticated: authStore.isAuthenticated,
    hasToken: !!authStore.token,
    tokenLength: authStore.token?.length || 0
  })
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('storage', handleStorageChange)
})

/* ── Auth ───────────────────────────────────────────── */
const logout = () => {
  authStore.logout()
  router.push('/login')
}

/* ── Nav items ──────────────────────────────────────── */
const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>' },
  { path: '/clients',   label: 'Clients',   icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87"/><path d="M16 3.13a4 4 0 010 7.75"/></svg>' },
  { path: '/users',     label: 'Users',     icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' },
  { path: '/roles',     label: 'Roles',     icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>' },
  { path: '/rights',    label: 'Rights',    icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0110 0v4"/></svg>' },
  { path: '/sectors',   label: 'Sectors',   icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>' },
  { path: '/employees', label: 'Employees', icon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="22" y1="11" x2="16" y2="11"/><line x1="19" y1="8" x2="19" y2="14"/></svg>' },
]
</script>

<style scoped>
/* ─── APP SHELL ─────────────────────────────────────────── */
.app-container { min-height: 100vh; }

/* ─── NAVBAR ────────────────────────────────────────────── */
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0 1.5rem;
  height: 64px;
  background: var(--navbar-bg);
  border-bottom: 1px solid var(--border);
  backdrop-filter: blur(24px) saturate(180%);
  transition: all 0.4s ease;
  overflow: hidden;
}
.navbar--scrolled {
  height: 56px;
  background: var(--navbar-scrolled);
  box-shadow: 0 8px 32px rgba(0,0,0,0.15), 0 0 0 1px var(--border);
}

.navbar__scanline {
  position: absolute;
  top: 0; left: -100%;
  width: 60%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(0,212,245,0.5), transparent);
  animation: scanline 5s ease-in-out infinite;
  pointer-events: none;
}
@keyframes scanline { 0% { left: -60%; } 100% { left: 160%; } }

/* ─── BRAND ─────────────────────────────────────────────── */
.navbar__brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  flex-shrink: 0;
  margin-right: auto;
}
.brand-icon {
  width: 30px; height: 30px;
  color: var(--cyan);
  filter: drop-shadow(0 0 8px var(--cyan-glow));
  animation: iconPulse 3s ease-in-out infinite;
}
@keyframes iconPulse {
  0%, 100% { filter: drop-shadow(0 0 5px var(--cyan-glow)); }
  50%       { filter: drop-shadow(0 0 14px var(--cyan-glow)); }
}
.brand-text { display: flex; flex-direction: column; line-height: 1; }
.brand-name {
  font-family: var(--font-display);
  font-size: 1.05rem;
  font-weight: 800;
  color: var(--text-primary);
  letter-spacing: 0.02em;
}
.brand-accent { color: var(--cyan); text-shadow: 0 0 10px var(--cyan-glow); }
.brand-sub {
  font-family: var(--font-display);
  font-size: 0.58rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--text-muted);
  margin-top: 2px;
}

/* ─── NAV LINKS ─────────────────────────────────────────── */
.navbar__links {
  display: flex;
  align-items: center;
  gap: 0.1rem;
  justify-content: center;
  flex: 1;
}
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.7rem;
  border-radius: 6px;
  color: var(--text-muted);
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 0.76rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: all 0.2s ease;
  position: relative;
}
.nav-item__icon { display: flex; align-items: center; opacity: 0.6; transition: opacity 0.2s; }
.nav-item:hover { color: var(--text-primary); background: var(--bg-glass); }
.nav-item:hover .nav-item__icon { opacity: 1; }
.nav-item.router-link-active {
  color: var(--cyan);
  background: var(--cyan-dim);
}
.nav-item.router-link-active .nav-item__icon { opacity: 1; }
.nav-item.router-link-active::after {
  content: '';
  position: absolute;
  bottom: -1px; left: 20%; right: 20%;
  height: 2px;
  border-radius: 2px;
  background: linear-gradient(90deg, transparent, var(--cyan), transparent);
  box-shadow: 0 0 8px var(--cyan-glow);
}

/* ─── NAVBAR ACTIONS ────────────────────────────────────── */
.navbar__actions {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  flex-shrink: 0;
  margin-left: auto;
}

/* ─── USER PILL ─────────────────────────────────────────── */
.user-pill {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 0.28rem 0.75rem 0.28rem 0.28rem;
  background: var(--bg-glass);
  border: 1px solid var(--border);
  border-radius: 100px;
}
.user-avatar {
  width: 26px; height: 26px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 800;
  color: white;
  box-shadow: 0 0 10px var(--cyan-glow);
}
.user-name {
  font-family: var(--font-display);
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--text-secondary);
  letter-spacing: 0.02em;
}

/* ─── LOGOUT ─────────────────────────────────────────────── */
.btn-logout {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.38rem 0.85rem;
  background: rgba(242,84,114,0.08);
  border: 1px solid rgba(242,84,114,0.2);
  border-radius: 6px;
  color: var(--rose);
  cursor: pointer;
  font-family: var(--font-display);
  font-size: 0.74rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  transition: all 0.2s;
}
.btn-logout:hover {
  background: rgba(242,84,114,0.16);
  border-color: rgba(242,84,114,0.4);
  box-shadow: 0 0 14px rgba(242,84,114,0.2);
}

/* ─── THEME TOGGLE ─────────────────────────────────────── */
.theme-toggle {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.5rem 0.25rem 0.35rem;
  background: transparent;
  border: 1.5px solid var(--cyan);
  border-radius: 50px;
  cursor: pointer;
  font-family: var(--font-display);
  transition: all 0.3s ease;
  white-space: nowrap;
  outline: none;
}
.theme-toggle:hover {
  background: var(--bg-glass);
  box-shadow: 0 0 20px rgba(0, 212, 245, 0.25);
}
.theme-toggle:active {
  transform: scale(0.98);
}
.theme-toggle__track {
  display: flex;
  align-items: center;
  width: 40px;
  height: 22px;
  background: #505876;
  border: none;
  border-radius: 50px;
  padding: 2px;
  position: relative;
  flex-shrink: 0;
  order: 1;
}
[data-theme="light"] .theme-toggle__track {
  background: #c0d8e8;
}
.theme-toggle__knob {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  background: #ffffff;
  border-radius: 50%;
  position: absolute;
  left: -5px;
  transition: left 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 3px 8px rgba(0, 0, 0, 0.25);
}
[data-theme="light"] .theme-toggle__knob {
  left: 2px;
  box-shadow: 0 3px 8px rgba(0, 100, 160, 0.2);
}
.theme-toggle__moon,
.theme-toggle__sun {
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  opacity: 1;
  transition: opacity 0.3s ease;
}
.theme-toggle__moon { 
  opacity: 1; 
  color: transparent;
}
[data-theme="light"] .theme-toggle__moon { 
  opacity: 0; 
}
[data-theme="light"] .theme-toggle__sun { 
  opacity: 1; 
  color: transparent;
}
.theme-toggle__sun { 
  opacity: 0;
  color: transparent;
}
.theme-toggle__label {
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: var(--text-secondary);
  transition: color 0.3s ease;
  order: 2;
}
.theme-toggle:hover .theme-toggle__label {
  color: var(--text-primary);
}

/* ─── MOBILE TOGGLE ─────────────────────────────────────── */
.navbar__toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 8px;
  background: none;
  border: none;
  cursor: pointer;
}
.toggle-bar {
  display: block;
  width: 22px; height: 2px;
  background: var(--text-secondary);
  border-radius: 2px;
  transition: all 0.3s;
}
.toggle-bar.open:nth-child(1) {
  transform: rotate(45deg) translateY(11px);
}
.toggle-bar.open:nth-child(2) {
  opacity: 0;
}
.toggle-bar.open:nth-child(3) {
  transform: rotate(-45deg) translateY(-11px);
}

/* ─── MAIN CONTENT ──────────────────────────────────────── */
.main-content {
  padding: 2rem 2.5rem;
  max-width: 1440px;
  margin: 0 auto;
}

/* ─── PAGE TRANSITIONS ──────────────────────────────────── */
.page-enter-active, .page-leave-active { transition: all 0.3s cubic-bezier(0.4,0,0.2,1); }
.page-enter-from { opacity: 0; transform: translateY(12px); }
.page-leave-to   { opacity: 0; transform: translateY(-8px); }

/* ─── RESPONSIVE ────────────────────────────────────────── */
@media (max-width: 1100px) {
  .navbar {
    flex-wrap: wrap;
    height: auto;
    min-height: 64px;
  }
  .navbar__brand {
    flex-shrink: 0;
    order: 1;
  }
  .navbar__toggle {
    display: flex;
    order: 2;
    margin-left: auto;
    flex-shrink: 0;
  }
  .navbar__links {
    order: 3;
    width: 100%;
    display: none;
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    padding: 1rem;
    background: var(--navbar-scrolled);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(24px);
    gap: 0.25rem;
    flex: none;
  }
  .navbar__links.is-open {
    display: flex;
  }
  .navbar__actions {
    order: 4;
    flex-shrink: 0;
  }
  .nav-item {
    padding: 0.7rem 1rem;
  }
  .main-content {
    padding: 1.5rem 1rem;
  }
}
</style>





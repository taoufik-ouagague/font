<template>
  <div class="dashboard">
    <!-- Hero welcome bar -->
    <div class="welcome-bar">
      <div class="welcome-bar__content">
        <div class="welcome-bar__left">
          <div class="welcome-avatar">
            {{ (authStore.user?.username || authStore.user?.login || 'U')[0].toUpperCase() }}
          </div>
          <div>
            <p class="welcome-greeting">Good {{ timeOfDay }},</p>
            <h1 class="welcome-name">{{ authStore.user?.username || authStore.user?.login }}</h1>
          </div>
        </div>
        <div class="welcome-bar__right">
          <div class="datetime-display">
            <span class="date-val">{{ currentDate }}</span>
            <span class="time-val">{{ currentTime }}</span>
          </div>
          <div class="system-status">
            <span class="status-dot"></span>
            All systems operational
          </div>
        </div>
      </div>
      <div class="welcome-bar__glow"></div>
    </div>

    <!-- Module cards grid -->
    <div class="modules-grid">
      <router-link
        v-for="(mod, i) in modules"
        :key="mod.path"
        :to="mod.path"
        class="module-card"
        :style="{ '--delay': `${i * 0.07}s`, '--accent': mod.color }"
      >
        <div class="module-card__bg"></div>
        <div class="module-card__icon" v-html="mod.icon"></div>
        <div class="module-card__body">
          <h3 class="module-card__title">{{ mod.title }}</h3>
          <p class="module-card__desc">{{ mod.desc }}</p>
        </div>
        <div class="module-card__arrow">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
          </svg>
        </div>
        <div class="module-card__glow"></div>
      </router-link>
    </div>

   
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useAuthStore } from '../stores/auth'

const authStore = useAuthStore()

const now = ref(new Date())
let timer = null

onMounted(() => { timer = setInterval(() => now.value = new Date(), 1000) })
onUnmounted(() => clearInterval(timer))

const currentTime = computed(() => now.value.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
const currentDate = computed(() => now.value.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }))
const timeOfDay = computed(() => {
  const h = now.value.getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
})

const modules = [
  {
    path: '/clients',
    title: 'Clients',
    desc: 'Manage client accounts & profiles',
    color: '#00d4f5',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 00-3-3.87"/>
      <path d="M16 3.13a4 4 0 010 7.75"/>
    </svg>`
  },
  {
    path: '/contacts',
    title: 'Contacts',
    desc: 'Client contact management',
    color: '#ec4899',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
    </svg>`
  },
  {
    path: '/contracts',
    title: 'Contracts',
    desc: 'Client contract management',
    color: '#f59e0b',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/>
      <polyline points="14 2 14 8 20 8"/>
      <line x1="12" y1="11" x2="12" y2="17"/>
      <line x1="9" y1="14" x2="15" y2="14"/>
    </svg>`
  },
  {
    path: '/contract-followups',
    title: 'Follow-ups',
    desc: 'Contract follow-up tracking',
    color: '#06b6d4',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <circle cx="12" cy="12" r="1"/>
      <circle cx="19" cy="12" r="1"/>
      <circle cx="5" cy="12" r="1"/>
      <path d="M3 6l3-3m15 0l3 3m-3 12l3 3m-15 0l3-3"/>
    </svg>`
  },
  {
    path: '/contract-types',
    title: 'Contract Types',
    desc: 'Contract type definitions',
    color: '#8b5cf6',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <path d="M9 9h6M9 13h6M9 17h4"/>
    </svg>`
  },
  {
    path: '/client-projects',
    title: 'Client Projects',
    desc: 'Projects for clients',
    color: '#8b5cf6',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>`
  },
  {
    path: '/users',
    title: 'Users',
    desc: 'User accounts & authentication',
    color: '#a78bfa',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
      <circle cx="12" cy="7" r="4"/>
    </svg>`
  },
  {
    path: '/roles',
    title: 'Roles',
    desc: 'Role definitions & hierarchy',
    color: '#f59e0b',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>`
  },
  {
    path: '/rights',
    title: 'Rights',
    desc: 'Access rights & permissions',
    color: '#f25472',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3" y="11" width="18" height="11" rx="2"/>
      <path d="M7 11V7a5 5 0 0110 0v4"/>
    </svg>`
  },
  {
    path: '/sectors',
    title: 'Sectors',
    desc: 'Organizational sector management',
    color: '#10b981',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/>
    </svg>`
  },
  {
    path: '/employees',
    title: 'Employees',
    desc: 'Employee directory & records',
    color: '#3b82f6',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/>
      <circle cx="9" cy="7" r="4"/>
      <line x1="19" y1="8" x2="19" y2="14"/>
      <line x1="22" y1="11" x2="16" y2="11"/>
    </svg>`
  },
  {
    path: '/functions',
    title: 'Functions',
    desc: 'Function definitions',
    color: '#06b6d4',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <polyline points="12 3 20 7.5 20 16.5 12 21 4 16.5 4 7.5 12 3"/>
      <polyline points="12 12 20 7.5"/>
      <polyline points="12 12 12 21"/>
      <polyline points="12 12 4 7.5"/>
    </svg>`
  },
  {
    path: '/metiers',
    title: 'Metiers',
    desc: 'Trade & profession management',
    color: '#f97316',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M6 9h12M6 9l1.5-4.5h9l1.5 4.5M6 9v8a2 2 0 002 2h8a2 2 0 002-2V9"/>
      <circle cx="8" cy="15" r="1"/><circle cx="16" cy="15" r="1"/>
    </svg>`
  },
  {
    path: '/projects',
    title: 'Projects',
    desc: 'General project management',
    color: '#14b8a6',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <path d="M3 9h18M9 3v18"/>
    </svg>`
  },
  {
    path: '/organisms',
    title: 'Organizations',
    desc: 'Organization management',
    color: '#6366f1',
    icon: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
    </svg>`
  },
]


</script>

<style scoped>
.dashboard { display: flex; flex-direction: column; gap: 2rem; }

/* ─── WELCOME BAR ───────────────────────────────────────── */
.welcome-bar {
  position: relative;
  background: linear-gradient(135deg, rgba(0, 212, 245, 0.06) 0%, rgba(124, 92, 191, 0.08) 100%);
  border: 1px solid var(--border);
  border-radius: var(--radius-xl);
  padding: 1.75rem 2.5rem;
  overflow: hidden;
  animation: cardReveal 0.5s ease both;
}

.welcome-bar::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 1px;
  background: linear-gradient(90deg, transparent, var(--cyan), var(--amber), transparent);
  opacity: 0.8;
}

.welcome-bar__glow {
  position: absolute;
  top: -60px; right: -60px;
  width: 250px; height: 250px;
  background: radial-gradient(circle, rgba(0, 212, 245, 0.08), transparent 70%);
  pointer-events: none;
}

.welcome-bar__content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
  flex-wrap: wrap;
}

.welcome-bar__left {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.welcome-avatar {
  width: 56px; height: 56px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--violet), var(--cyan));
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: var(--font-display);
  font-size: 1.4rem;
  font-weight: 800;
  color: white;
  box-shadow: 0 0 20px rgba(0, 212, 245, 0.3), 0 0 0 3px rgba(0, 212, 245, 0.1);
  flex-shrink: 0;
}

.welcome-greeting {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 400;
  letter-spacing: 0.02em;
  margin-bottom: 0.15rem;
}

.welcome-name {
  font-family: var(--font-display);
  font-size: 1.6rem;
  font-weight: 800;
  background: linear-gradient(135deg, white, var(--cyan));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.welcome-bar__right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.5rem;
}

.datetime-display {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}
.date-val {
  font-size: 0.8rem;
  color: var(--text-muted);
  font-weight: 500;
  letter-spacing: 0.04em;
}
.time-val {
  font-family: var(--font-display);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  letter-spacing: 0.06em;
  font-variant-numeric: tabular-nums;
}

.system-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.78rem;
  color: #34d399;
  font-weight: 600;
  letter-spacing: 0.04em;
}
.status-dot {
  width: 7px; height: 7px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 8px #34d399;
  animation: pulse-green 2s ease infinite;
}

/* ─── MODULES GRID ──────────────────────────────────────── */
.modules-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.25rem;
}

.module-card {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1.25rem;
  padding: 1.5rem;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  text-decoration: none;
  overflow: hidden;
  transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);
  animation: cardReveal 0.5s ease both;
  animation-delay: var(--delay);
  backdrop-filter: blur(20px);
  cursor: pointer;
}

.module-card__bg {
  position: absolute; inset: 0;
  background: radial-gradient(ellipse at top left, color-mix(in srgb, var(--accent) 8%, transparent), transparent 60%);
  opacity: 0;
  transition: opacity 0.35s;
}

.module-card:hover {
  border-color: var(--accent);
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--accent), 0 0 20px color-mix(in srgb, var(--accent) 20%, transparent);
}

.module-card:hover .module-card__bg { opacity: 1; }
.module-card:hover .module-card__arrow { transform: translateX(4px); opacity: 1; color: var(--accent); }
.module-card:hover .module-card__glow { opacity: 1; }

/* Top line that slides in on hover */
.module-card::before {
  content: '';
  position: absolute;
  top: 0; left: 0;
  width: 0; height: 2px;
  background: var(--accent);
  box-shadow: 0 0 8px var(--accent);
  transition: width 0.35s ease;
  border-radius: 2px;
}
.module-card:hover::before { width: 100%; }

.module-card__icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 56px; height: 56px;
  border-radius: var(--radius-md);
  background: color-mix(in srgb, var(--accent) 10%, transparent);
  border: 1px solid color-mix(in srgb, var(--accent) 25%, transparent);
  color: var(--accent);
  flex-shrink: 0;
  transition: all 0.3s;
  position: relative;
  z-index: 1;
}

.module-card:hover .module-card__icon {
  box-shadow: 0 0 20px color-mix(in srgb, var(--accent) 30%, transparent);
}

.module-card__body {
  flex: 1;
  position: relative;
  z-index: 1;
}

.module-card__title {
  font-family: var(--font-display);
  font-size: 1rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.25rem;
  transition: color 0.2s;
}
.module-card:hover .module-card__title { color: var(--accent); }

.module-card__desc {
  font-size: 0.8rem;
  color: var(--text-muted);
  line-height: 1.4;
}

.module-card__arrow {
  color: var(--text-muted);
  opacity: 0.4;
  transition: all 0.3s;
  flex-shrink: 0;
  position: relative;
  z-index: 1;
}

.module-card__glow {
  position: absolute;
  bottom: -30px; right: -30px;
  width: 100px; height: 100px;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 15%, transparent), transparent 70%);
  opacity: 0;
  transition: opacity 0.35s;
  pointer-events: none;
}

/* ─── INFO SECTION ──────────────────────────────────────── */
.info-badge {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.3rem 0.9rem;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.25);
  border-radius: 100px;
  font-family: var(--font-display);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #34d399;
}
.info-badge__dot {
  width: 6px; height: 6px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 6px #34d399;
  animation: pulse-green 2s ease infinite;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border);
  border-radius: var(--radius-md);
  overflow: hidden;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 1.25rem 1.5rem;
  background: var(--bg-deep);
  transition: background 0.2s;
}
.info-item:hover { background: var(--bg-glass-hover); }

.info-item__label {
  font-family: var(--font-display);
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--text-muted);
}
.info-item__value {
  font-size: 0.92rem;
  font-weight: 500;
  color: var(--cyan);
}

/* ─── RESPONSIVE ────────────────────────────────────────── */
@media (max-width: 1024px) {
  .modules-grid { grid-template-columns: repeat(2, 1fr); }
  .info-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 640px) {
  .modules-grid { grid-template-columns: 1fr; }
  .info-grid { grid-template-columns: 1fr; }
  .welcome-bar__right { display: none; }
}
</style>
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

const darkTheme = {
  dark: true,
  colors: {
    // Primary palette
    primary: '#00d4f5',
    secondary: '#7c5cbf',
    accent: '#f5a623',
    surface: '#080f1f',
    background: '#020817',
    
    // Status colors
    error: '#f25472',
    warning: '#f5a623',
    info: '#00d4f5',
    success: '#4CAF50',
    
    // Custom semantic colors
    'bg-void': '#020817',
    'bg-deep': '#080f1f',
    'bg-surface': 'rgba(8, 20, 48, 0.75)',
    'bg-glass': 'rgba(255, 255, 255, 0.035)',
    'bg-glass-hover': 'rgba(255, 255, 255, 0.065)',
    'bg-input': 'rgba(255, 255, 255, 0.04)',
    
    'cyan': '#00d4f5',
    'cyan-dim': 'rgba(0, 212, 245, 0.15)',
    'cyan-glow': 'rgba(0, 212, 245, 0.35)',
    'amber': '#f5a623',
    'amber-dim': 'rgba(245, 166, 35, 0.15)',
    'amber-glow': 'rgba(245, 166, 35, 0.35)',
    'violet': '#7c5cbf',
    'rose': '#f25472',
    
    'text-primary': '#e8f0fe',
    'text-secondary': '#8ba0c4',
    'text-muted': '#4a6080',
    
    'border': 'rgba(0, 212, 245, 0.12)',
    'border-hover': 'rgba(0, 212, 245, 0.4)',
    
    'navbar-bg': 'rgba(8, 15, 31, 0.75)',
    'navbar-scrolled': 'rgba(2, 8, 23, 0.92)',
    'table-head-bg': 'rgba(0, 212, 245, 0.04)',
    'table-row-hover': 'rgba(255, 255, 255, 0.065)',
    
    'toggle-track': 'rgba(0, 212, 245, 0.15)',
    'toggle-border': 'rgba(0, 212, 245, 0.3)'
  }
}

const lightTheme = {
  dark: false,
  colors: {
    // Primary palette
    primary: '#0088aa',
    secondary: '#6343a3',
    accent: '#c97a00',
    surface: '#ffffff',
    background: '#edf2fb',
    
    // Status colors
    error: '#c43060',
    warning: '#c97a00',
    info: '#0088aa',
    success: '#4CAF50',
    
    // Custom semantic colors
    'bg-void': '#edf2fb',
    'bg-deep': '#dce6f7',
    'bg-surface': 'rgba(255, 255, 255, 0.9)',
    'bg-glass': 'rgba(255, 255, 255, 0.7)',
    'bg-glass-hover': 'rgba(255, 255, 255, 0.95)',
    'bg-input': 'rgba(255, 255, 255, 0.95)',
    
    'cyan': '#0088aa',
    'cyan-dim': 'rgba(0, 136, 170, 0.1)',
    'cyan-glow': 'rgba(0, 136, 170, 0.2)',
    'amber': '#c97a00',
    'amber-dim': 'rgba(201, 122, 0, 0.1)',
    'amber-glow': 'rgba(201, 122, 0, 0.2)',
    'violet': '#6343a3',
    'rose': '#c43060',
    
    'text-primary': '#0c1830',
    'text-secondary': '#2e4870',
    'text-muted': '#6a88aa',
    
    'border': 'rgba(0, 100, 160, 0.14)',
    'border-hover': 'rgba(0, 136, 170, 0.45)',
    
    'navbar-bg': 'rgba(237, 244, 255, 0.85)',
    'navbar-scrolled': 'rgba(226, 236, 255, 0.96)',
    'table-head-bg': 'rgba(0, 100, 160, 0.04)',
    'table-row-hover': 'rgba(0, 136, 170, 0.04)',
    
    'toggle-track': 'rgba(0, 136, 170, 0.1)',
    'toggle-border': 'rgba(0, 136, 170, 0.3)'
  }
}

export const vuetify = createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi
    }
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: lightTheme,
      dark: darkTheme
    }
  }
})

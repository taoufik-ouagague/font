import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('../views/LoginView.vue'),
    meta: { requiresAuth: false }
  },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: () => import('../views/DashboardView.vue'),
    meta: { requiresAuth: true }
  },
  // Clients routes
  {
    path: '/clients',
    name: 'Clients',
    component: () => import('../views/ClientsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/clients/create',
    name: 'CreateClient',
    component: () => import('../views/ClientFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/clients/:id/edit',
    name: 'EditClient',
    component: () => import('../views/ClientFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Client Projects routes
  {
    path: '/client-projects',
    name: 'ClientProjects',
    component: () => import('../views/ClientProjectsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/client-projects/create',
    name: 'CreateClientProject',
    component: () => import('../views/ClientProjectFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/client-projects/:id/edit',
    name: 'EditClientProject',
    component: () => import('../views/ClientProjectFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Client Contracts routes
  {
    path: '/contracts',
    name: 'ClientContracts',
    component: () => import('../views/ClientContractsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contracts/create',
    name: 'CreateContract',
    component: () => import('../views/ClientContractFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contracts/:id/edit',
    name: 'EditContract',
    component: () => import('../views/ClientContractFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Contract Follow-ups routes
  {
    path: '/contract-followups',
    name: 'ContractFollowUps',
    component: () => import('../views/ClientContractFollowUpView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contract-followups/create',
    name: 'CreateFollowUp',
    component: () => import('../views/ClientContractFollowUpFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contract-followups/:id/edit',
    name: 'EditFollowUp',
    component: () => import('../views/ClientContractFollowUpFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Contract Types routes
  {
    path: '/contract-types',
    name: 'ContractTypes',
    component: () => import('../views/ContractTypesView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contract-types/create',
    name: 'CreateContractType',
    component: () => import('../views/ContractTypeFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contract-types/:id/edit',
    name: 'EditContractType',
    component: () => import('../views/ContractTypeFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Users routes
  {
    path: '/users',
    name: 'Users',
    component: () => import('../views/UsersView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/users/create',
    name: 'CreateUser',
    component: () => import('../views/UserFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/users/:id/edit',
    name: 'EditUser',
    component: () => import('../views/UserFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Roles routes
  {
    path: '/roles',
    name: 'Roles',
    component: () => import('../views/RolesView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roles/create',
    name: 'CreateRole',
    component: () => import('../views/RoleFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roles/:id/edit',
    name: 'EditRole',
    component: () => import('../views/RoleFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/roles/:id/rights',
    name: 'RoleRights',
    component: () => import('../views/RoleRightsView.vue'),
    meta: { requiresAuth: true }
  },
  // Rights routes
  {
    path: '/rights',
    name: 'Rights',
    component: () => import('../views/RightsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/rights/create',
    name: 'CreateRight',
    component: () => import('../views/RightFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/rights/:id/edit',
    name: 'EditRight',
    component: () => import('../views/RightFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Sectors routes
  {
    path: '/sectors',
    name: 'Sectors',
    component: () => import('../views/SectorsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/sectors/create',
    name: 'CreateSector',
    component: () => import('../views/SectorFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/sectors/:id/edit',
    name: 'EditSector',
    component: () => import('../views/SectorFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Employees routes
  {
    path: '/employees',
    name: 'Employees',
    component: () => import('../views/EmployeesView.vue'),
    meta: { requiresAuth: true }
  },
  // Client Contacts routes
  {
    path: '/contacts',
    name: 'ClientContacts',
    component: () => import('../views/ClientContactsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contacts/create',
    name: 'CreateContact',
    component: () => import('../views/ClientContactFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/contacts/:id/edit',
    name: 'EditContact',
    component: () => import('../views/ClientContactFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Functions routes
  {
    path: '/functions',
    name: 'Functions',
    component: () => import('../views/FunctionsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/functions/create',
    name: 'CreateFunction',
    component: () => import('../views/FunctionFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/functions/:id/edit',
    name: 'EditFunction',
    component: () => import('../views/FunctionFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Metiers routes
  {
    path: '/metiers',
    name: 'Metiers',
    component: () => import('../views/MetiersView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/metiers/create',
    name: 'CreateMetier',
    component: () => import('../views/MetierFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/metiers/:id/edit',
    name: 'EditMetier',
    component: () => import('../views/MetierFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Projects routes
  {
    path: '/projects',
    name: 'Projects',
    component: () => import('../views/ProjectsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects/create',
    name: 'CreateProject',
    component: () => import('../views/ProjectFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/projects/:id/edit',
    name: 'EditProject',
    component: () => import('../views/ProjectFormView.vue'),
    meta: { requiresAuth: true }
  },
  // Organisms routes
  {
    path: '/organisms',
    name: 'Organisms',
    component: () => import('../views/OrganismsView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/organisms/create',
    name: 'CreateOrganism',
    component: () => import('../views/OrganismFormView.vue'),
    meta: { requiresAuth: true }
  },
  {
    path: '/organisms/:id/edit',
    name: 'EditOrganism',
    component: () => import('../views/OrganismFormView.vue'),
    meta: { requiresAuth: true }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Navigation guard for authentication
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore()
  
  // Safety check: if token in storage but store doesn't have it, restore it
  const tokenInStorage = localStorage.getItem('token')
  if (tokenInStorage && !authStore.token) {
    console.warn('[Router Guard] ⚠️ RECOVERING: Token found in storage, restoring to auth store')
    authStore.token = tokenInStorage
    const userInStorage = localStorage.getItem('user')
    if (userInStorage) {
      authStore.user = JSON.parse(userInStorage)
    }
  }
  
  const isAuthenticated = authStore.isAuthenticated || !!tokenInStorage
  const requiresAuth = to.meta.requiresAuth
  
  console.log('[Router Guard]', {
    to: to.path,
    from: from.path,
    isAuthenticated,
    requiresAuth,
    tokenInStore: !!authStore.token,
    tokenInStorage: !!tokenInStorage
  })
  
  // Route requires auth
  if (requiresAuth && !isAuthenticated) {
    console.warn('[Router Guard] ❌ Route requires auth but not authenticated')
    next('/login')
  }
  // Authenticated user trying to access login
  else if (to.path === '/login' && isAuthenticated) {
    console.log('[Router Guard] ℹ️ Redirecting to dashboard (already authenticated)')
    next('/dashboard')
  }
  // Proceed normally
  else {
    console.log('[Router Guard] ✅ Proceeding to', to.path)
    next()
  }
})

export default router

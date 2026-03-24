import apiClient from './client'

export const authAPI = {
  login: (credentials) => 
    apiClient.post('/auth/login', credentials),
    
  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }
}

export const clientsAPI = {
  listClients: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clients/listClients', filters, { params: { page, size } }),
    
  getActiveClients: () =>
    apiClient.get('/clients/getActiveClients'),
    
  getClient: (clientId) =>
    apiClient.get(`/clients/getClient/${clientId}`),
    
  createClient: (data) =>
    apiClient.post('/clients/addClient', data),
    
  updateClient: (clientId, data) =>
    apiClient.post(`/clients/updateClient/${clientId}`, data),
    
  deleteClient: (clientId) =>
    apiClient.post(`/clients/deleteClient/${clientId}`),
    
  enableDisableClient: (clientId, statusBool) =>
    apiClient.post(`/clients/enableDisable/${clientId}`, { statusBool })
}

export const employeesAPI = {
  listEmployees: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/employes/listEmployes', filters, { params: { page, size } }),
    
  getActiveEmployees: () =>
    apiClient.get('/employes/getActiveEmployes'),
    
  getEmployee: (employeId) =>
    apiClient.get(`/employes/getEmploye/${employeId}`),
    
  createEmployee: (data) =>
    apiClient.post('/employes/addEmploye', data),
    
  updateEmployee: (employeId, data) =>
    apiClient.post(`/employes/updateEmploye/${employeId}`, data),
    
  deleteEmployee: (employeId) =>
    apiClient.post(`/employes/deleteEmploye/${employeId}`),
    
  enableDisableEmployee: (employeId, statusBool) =>
    apiClient.post(`/employes/enableDisable/${employeId}`, { statusBool })
}

export const sectorsAPI = {
  listSectors: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/secteursActivites/listSecteurs', filters, { params: { page, size } }),
    
  getActiveSectors: () =>
    apiClient.get('/secteursActivites/getActiveSecteurs'),
    
  getSector: (secteurId) =>
    apiClient.get(`/secteursActivites/getSecteur/${secteurId}`),
    
  createSector: (data) =>
    apiClient.post('/secteursActivites/addSecteur', data),
    
  updateSector: (secteurId, data) =>
    apiClient.post(`/secteursActivites/updateSecteur/${secteurId}`, data),
    
  deleteSector: (secteurId) =>
    apiClient.post(`/secteursActivites/deleteSecteur/${secteurId}`),
    
  enableDisableSector: (secteurId, statusBool) =>
    apiClient.post(`/secteursActivites/enableDisable/${secteurId}`, { statusBool })
}

export const rightsAPI = {
  listRights: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/securite/droits/listDroits', filters, { params: { page, size } }),
    
  getRight: (droitId) =>
    apiClient.get(`/securite/droits/getDroit/${droitId}`),
    
  createRight: (data) =>
    apiClient.post('/securite/droits/addDroit', data),
    
  updateRight: (droitId, data) =>
    apiClient.post(`/securite/droits/updateDroit/${droitId}`, data),
    
  deleteRight: (droitId) =>
    apiClient.post(`/securite/droits/deleteDroit/${droitId}`)
}

export const rolesAPI = {
  listRoles: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/securite/roles/listRoles', filters, { params: { page, size } }),
    
  getActiveRoles: () =>
    apiClient.get('/securite/roles/getActiveRoles'),
    
  getRole: (roleId) =>
    apiClient.get(`/securite/roles/getRole/${roleId}`),
    
  createRole: (data) =>
    apiClient.post('/securite/roles/addRole', data),
    
  updateRole: (roleId, data) =>
    apiClient.post(`/securite/roles/updateRole/${roleId}`, data),
    
  deleteRole: (roleId) =>
    apiClient.post(`/securite/roles/deleteRole/${roleId}`)
}

export const usersAPI = {
  listUsers: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/securite/users/listUsers', filters, { params: { page, size } }),
    
  getActiveUsers: () =>
    apiClient.get('/securite/users/getActiveUsers'),
    
  getUser: (userId) =>
    apiClient.get(`/securite/users/getUser/${userId}`),
    
  createUser: (data) =>
    apiClient.post('/securite/users/addUser', data),
    
  updateUser: (userId, data) =>
    apiClient.post(`/securite/users/updateUser/${userId}`, data),
    
  deleteUser: (userId) =>
    apiClient.post(`/securite/users/deleteUser/${userId}`),
    
  enableDisableUser: (userId, statusBool) =>
    apiClient.post(`/securite/users/enableDisable/${userId}`, { statusBool }),
    
  resetPassword: (userId) =>
    apiClient.post(`/securite/users/resetPwd/${userId}`)
}

export const roleRightsAPI = {
  getRoleDroits: (roleId) =>
    apiClient.get(`/securite/rolesDroits/getRoleDroits/${roleId}`),
    
  affecterDroit: (roleId, droitIds) =>
    apiClient.post(`/securite/rolesDroits/affecterDroit/${roleId}`, { ids: droitIds }),
    
  desaffecterDroit: (roleId, droitIds) =>
    apiClient.post(`/securite/rolesDroits/desaffecterDroit/${roleId}`, { ids: droitIds })
}

export const userRightsAPI = {
  getUserDroits: (userId, roleId) =>
    apiClient.post(`/securite/usersDroits/getUserDroits/${userId}`, { roleId }),
    
  affecterDroit: (roleId, droitIds) =>
    apiClient.post(`/securite/usersDroits/affecterDroit/${roleId}`, { ids: droitIds }),
    
  desaffecterDroit: (roleId, droitIds) =>
    apiClient.post(`/securite/usersDroits/desaffecterDroit/${roleId}`, { ids: droitIds })
}

export const clientContactsAPI = {
  listContacts: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clientsContacts/listContacts', filters, { params: { page, size } }),
    
  getActiveContacts: () =>
    apiClient.get('/clientsContacts/getActiveContacts'),
    
  getContactsByClient: (clientId) =>
    apiClient.get(`/clientsContacts/getContactsByClient/${clientId}`),
    
  getContact: (contactId) =>
    apiClient.get(`/clientsContacts/getContact/${contactId}`),
    
  createContact: (data) =>
    apiClient.post('/clientsContacts/addContact', data),
    
  updateContact: (contactId, data) =>
    apiClient.post(`/clientsContacts/updateContact/${contactId}`, data),
    
  deleteContact: (contactId) =>
    apiClient.post(`/clientsContacts/deleteContact/${contactId}`),
    
  enableDisableContact: (contactId, statusBool) =>
    apiClient.post(`/clientsContacts/enableDisable/${contactId}`, { statusBool })
}

export const clientProjectsAPI = {
  listClientProjects: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clientsProjets/listClientsProjets', filters, { params: { page, size } }),
    
  getActiveClientProjects: () =>
    apiClient.get('/clientsProjets/getActiveClientsProjets'),
    
  getClientProject: (clientProjetId) =>
    apiClient.get(`/clientsProjets/getClientProjet/${clientProjetId}`),
    
  createClientProject: (data) =>
    apiClient.post('/clientsProjets/addClientProjet', data),
    
  updateClientProject: (clientProjetId, data) =>
    apiClient.post(`/clientsProjets/updateClientProjet/${clientProjetId}`, data),
    
  deleteClientProject: (clientProjetId) =>
    apiClient.post(`/clientsProjets/deleteClientProjet/${clientProjetId}`),
    
  enableDisableClientProject: (clientProjetId, statusBool) =>
    apiClient.post(`/clientsProjets/enableDisable/${clientProjetId}`, { statusBool })
}

export const functionsAPI = {
  listFunctions: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/fonctions/listFonctions', filters, { params: { page, size } }),
    
  getActiveFunctions: () =>
    apiClient.get('/fonctions/getActiveFonctions'),
    
  getFunction: (fonctionId) =>
    apiClient.get(`/fonctions/getFonction/${fonctionId}`),
    
  createFunction: (data) =>
    apiClient.post('/fonctions/addFonction', data),
    
  updateFunction: (fonctionId, data) =>
    apiClient.post(`/fonctions/updateFonction/${fonctionId}`, data),
    
  deleteFunction: (fonctionId) =>
    apiClient.post(`/fonctions/deleteFonction/${fonctionId}`),
    
  enableDisableFunction: (fonctionId, statusBool) =>
    apiClient.post(`/fonctions/enableDisable/${fonctionId}`, { statusBool })
}

export const metiersAPI = {
  listMetiers: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/metiers/listMetiers', filters, { params: { page, size } }),
    
  getActiveMetiers: () =>
    apiClient.get('/metiers/getActiveMetiers'),
    
  getMetier: (metierId) =>
    apiClient.get(`/metiers/getMetier/${metierId}`),
    
  createMetier: (data) =>
    apiClient.post('/metiers/addMetier', data),
    
  updateMetier: (metierId, data) =>
    apiClient.post(`/metiers/updateMetier/${metierId}`, data),
    
  deleteMetier: (metierId) =>
    apiClient.post(`/metiers/deleteMetier/${metierId}`),
    
  enableDisableMetier: (metierId, statusBool) =>
    apiClient.post(`/metiers/enableDisable/${metierId}`, { statusBool })
}

export const projectsAPI = {
  listProjects: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/projets/listProjets', filters, { params: { page, size } }),
    
  getActiveProjects: () =>
    apiClient.get('/projets/getActiveProjets'),
    
  getProject: (projetId) =>
    apiClient.get(`/projets/getProjet/${projetId}`),
    
  createProject: (data) =>
    apiClient.post('/projets/addProjet', data),
    
  updateProject: (projetId, data) =>
    apiClient.post(`/projets/updateProjet/${projetId}`, data),
    
  deleteProject: (projetId) =>
    apiClient.post(`/projets/deleteProjet/${projetId}`),
    
  enableDisableProject: (projetId, statusBool) =>
    apiClient.post(`/projets/enableDisable/${projetId}`, { statusBool })
}

export const organismsAPI = {
  listOrganisms: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/organismes/listOrganismes', filters, { params: { page, size } }),
    
  getActiveOrganisms: () =>
    apiClient.get('/organismes/getActiveOrganismes'),
    
  getOrganism: (organismeId) =>
    apiClient.get(`/organismes/getOrganisme/${organismeId}`),
    
  createOrganism: (data) =>
    apiClient.post('/organismes/addOrganisme', data),
    
  updateOrganism: (organismeId, data) =>
    apiClient.post(`/organismes/updateOrganisme/${organismeId}`, data),
    
  deleteOrganism: (organismeId) =>
    apiClient.post(`/organismes/deleteOrganisme/${organismeId}`),
    
  enableDisableOrganism: (organismeId, statusBool) =>
    apiClient.post(`/organismes/enableDisable/${organismeId}`, { statusBool })
}

export const clientContractsAPI = {
  listContracts: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clientsContrats/listContrats', filters, { params: { page, size } }),
    
  getActiveContracts: () =>
    apiClient.get('/clientsContrats/getActiveContrats'),
    
  getContract: (contratId) =>
    apiClient.get(`/clientsContrats/getContrat/${contratId}`),
    
  createContract: (data) =>
    apiClient.post('/clientsContrats/addContrat', data),
    
  updateContract: (contratId, data) =>
    apiClient.post(`/clientsContrats/updateContrat/${contratId}`, data),
    
  deleteContract: (contratId) =>
    apiClient.post(`/clientsContrats/deleteContrat/${contratId}`),
    
  enableDisableContract: (contratId, statusBool) =>
    apiClient.post(`/clientsContrats/enableDisable/${contratId}`, { statusBool })
}

export const clientContractFollowUpAPI = {
  listFollowUps: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clientsContratsSuivi/listSuivis', filters, { params: { page, size } }),
    
  getActiveFollowUps: () =>
    apiClient.get('/clientsContratsSuivi/getActiveSuivis'),
    
  getFollowUpsByContract: (clientsContratsId) =>
    apiClient.get(`/clientsContratsSuivi/getSuivisByContrat/${clientsContratsId}`),
    
  getFollowUp: (suiviId) =>
    apiClient.get(`/clientsContratsSuivi/getSuivi/${suiviId}`),
    
  createFollowUp: (data) =>
    apiClient.post('/clientsContratsSuivi/addSuivi', data),
    
  updateFollowUp: (suiviId, data) =>
    apiClient.post(`/clientsContratsSuivi/updateSuivi/${suiviId}`, data),
    
  deleteFollowUp: (suiviId) =>
    apiClient.post(`/clientsContratsSuivi/deleteSuivi/${suiviId}`),
    
  enableDisableFollowUp: (suiviId, statusBool) =>
    apiClient.post(`/clientsContratsSuivi/enableDisable/${suiviId}`, { statusBool })
}

export const contractTypesAPI = {
  listContractTypes: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/typesContrats/listTypesContrats', filters, { params: { page, size } }),
    
  getActiveContractTypes: () =>
    apiClient.get('/typesContrats/getActiveTypesContrats'),
    
  getContractType: (typeContratId) =>
    apiClient.get(`/typesContrats/getTypeContrat/${typeContratId}`),
    
  createContractType: (data) =>
    apiClient.post('/typesContrats/addTypeContrat', data),
    
  updateContractType: (typeContratId, data) =>
    apiClient.post(`/typesContrats/updateTypeContrat/${typeContratId}`, data),
    
  deleteContractType: (typeContratId) =>
    apiClient.post(`/typesContrats/deleteTypeContrat/${typeContratId}`),
    
  setContractTypeStatus: (typeContratId, status) =>
    apiClient.post(`/typesContrats/setTypeContratStatus/${typeContratId}`, { status })
}

import apiClient from '../client'

export const clientsAPI = {
  listClients: (page = 0, size = 10, filters = {}) =>
    apiClient.post('/clients/listClients', filters, { params: { page, size } }),
    
  getActiveClients: () =>
    apiClient.get('/clients/getActiveClients'),
    
  getClient: (clientId) =>
    apiClient.get(`/clients/${clientId}`),

  createClient: (clientData) =>
    apiClient.post('/clients', clientData),

  updateClient: (clientId, clientData) =>
    apiClient.put(`/clients/${clientId}`, clientData),

  deleteClient: (clientId) =>
    apiClient.delete(`/clients/${clientId}`),

  searchClients: (query) =>
    apiClient.get('/clients/search', { params: { q: query } })
}

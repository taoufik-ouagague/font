import { createI18n } from 'vue-i18n'

const messages = {
  en: {
    common: {
      home: 'Home',
      logout: 'Logout',
      login: 'Login',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      create: 'Create',
      back: 'Back',
      search: 'Search',
      filter: 'Filter',
      sort: 'Sort'
    },
    auth: {
      login: 'Login',
      logout: 'Logout',
      email: 'Email',
      password: 'Password',
      forgotPassword: 'Forgot Password?',
      loginError: 'Login failed. Please check your credentials.',
      logoutSuccess: 'You have been logged out successfully.'
    }
  },
  fr: {
    common: {
      home: 'Accueil',
      logout: 'Déconnexion',
      login: 'Connexion',
      loading: 'Chargement...',
      error: 'Erreur',
      success: 'Succès',
      cancel: 'Annuler',
      save: 'Enregistrer',
      delete: 'Supprimer',
      edit: 'Modifier',
      create: 'Créer',
      back: 'Retour',
      search: 'Rechercher',
      filter: 'Filtrer',
      sort: 'Trier'
    },
    auth: {
      login: 'Connexion',
      logout: 'Déconnexion',
      email: 'Email',
      password: 'Mot de passe',
      forgotPassword: 'Mot de passe oublié?',
      loginError: 'Erreur de connexion. Veuillez vérifier vos identifiants.',
      logoutSuccess: 'Vous avez été déconnecté avec succès.'
    }
  }
}

export const i18n = createI18n({
  legacy: false,
  locale: localStorage.getItem('locale') || 'en',
  fallbackLocale: 'en',
  messages
})

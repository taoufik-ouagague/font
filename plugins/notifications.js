import { toast } from 'vue3-toastify'

export const notify = {
  success: (title, message = '') => {
    toast.success(`${title}${message ? ': ' + message : ''}`, {
      autoClose: 3000,
      position: 'top-right'
    })
  },
  error: (title, message = '') => {
    toast.error(`${title}${message ? ': ' + message : ''}`, {
      autoClose: 5000,
      position: 'top-right'
    })
  },
  warning: (title, message = '') => {
    toast.warning(`${title}${message ? ': ' + message : ''}`, {
      autoClose: 4000,
      position: 'top-right'
    })
  },
  info: (title, message = '') => {
    toast.info(`${title}${message ? ': ' + message : ''}`, {
      autoClose: 3000,
      position: 'top-right'
    })
  }
}

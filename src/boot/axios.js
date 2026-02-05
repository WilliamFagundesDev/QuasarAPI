import { boot } from 'quasar/wrappers'
import axios from 'axios'

// Criamos uma instância do axios com a baseURL relativa
const api = axios.create({ baseURL: '/api' })

export default boot(({ app }) => {
  // Torna o objeto 'api' disponível dentro dos componentes (this.$api)
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { api }
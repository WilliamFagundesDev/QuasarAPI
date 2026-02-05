import { ssrMiddleware } from 'quasar/wrappers'
import express from 'express'
// Importação das suas rotas existentes
import apiRoutes from '../../src-api/routes/index.js' 

export default ssrMiddleware(async ({ app }) => {
  // Middleware para processar JSON (substitui o app.use(express.json()) do seu app.js original)
  app.use(express.json())

  // Configuração das suas rotas sob o prefixo /api
  // Agora, o que era http://localhost:3000/programas será acessado em /api/programas
  app.use('/api', apiRoutes)
})
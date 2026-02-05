import { ssrMiddleware } from 'quasar/wrappers'
import express from 'express'
import apiRoutes from '../../src-api/routes/index.js' 

export default ssrMiddleware(async ({ app }) => {
  // Permite que o servidor entenda JSON no corpo das requisições
  app.use(express.json())

  // Define o prefixo /api para todas as rotas da sua pasta src-api
  app.use('/api', apiRoutes)
})
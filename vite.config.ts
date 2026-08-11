import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // A LP não possui roteador: rotas desconhecidas devem responder 404,
  // evitando cópias indexáveis da home em caminhos arbitrários.
  appType: 'mpa',
})

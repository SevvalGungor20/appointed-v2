import { app } from './app'

const PORT = Number(process.env.API_PORT ?? 4000)

// Yalnızca bu bilgisayardan erişilebilir
app.listen(PORT, '127.0.0.1', (error) => {
  if (error) throw error
  console.log(`Express API: http://localhost:${PORT}/api`)
})

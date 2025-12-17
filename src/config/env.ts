const API_KEY = process.env.API_KEY
const PORT = process.env.PORT

if (!API_KEY) {
  throw new Error('API_KEY no definida')
}

if (!PORT) {
  throw new Error('Puerto no definido')
}

export { API_KEY, PORT }

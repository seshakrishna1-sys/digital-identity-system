import 'dotenv/config'
import app from './app.js'
import { connectDatabase } from './config/database.js'

const port = Number(process.env.PORT || 3001)

connectDatabase(process.env.MONGO_URI)
  .then(() => app.listen(port, () => console.log(`API listening on http://localhost:${port}`)))
  .catch((error) => { console.error(`Server failed to start: ${error.message}`); process.exit(1) })

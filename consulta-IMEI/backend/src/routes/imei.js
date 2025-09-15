import express from 'express'
import { validateIMEI } from '../utils/validate.js'
import { querySources } from '../services/queryManager.js'


const router = express.Router()

// Rota de teste GET
router.get('/test', (req, res) => {
  res.json({ status: 'Backend funcionando', timestamp: new Date() });
});

router.post('/', async (req, res) => {
const { imei } = req.body
if (!validateIMEI(imei)) return res.status(400).json({ error: 'IMEI inválido' })
try {
const result = await querySources(imei)
res.json(result)
} catch (err) {
console.error(err)
res.status(502).json({ error: 'Erro ao consultar fontes' })
}
})


export default router
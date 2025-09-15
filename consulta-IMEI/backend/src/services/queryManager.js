import axios from 'axios'
import { fetchFromA } from './sourceA.js'
import { fetchFromB } from './sourceB.js'


export async function querySources(imei) {
const [a, b] = await Promise.allSettled([
fetchFromA(imei),
fetchFromB(imei)
])


// exemplo simples de consolidação
const response = { imei }
if (a.status === 'fulfilled') response.sourceA = a.value
if (b.status === 'fulfilled') response.sourceB = b.value
// regra de mesclagem: priorizar SourceA, completar com SourceB
response.merged = { ...b.value, ...a.value }
return response
}
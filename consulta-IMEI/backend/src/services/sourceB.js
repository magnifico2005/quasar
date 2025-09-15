import axios from 'axios'
export async function fetchFromB(imei) {
const url = `${process.env.SOURCE_A_URL}/lookup/${imei}`
const r = await axios.get(url, { timeout: 5000, headers: { Authorization: `Bearer ${process.env.SOURCE_A_KEY}` } })
return r.data
}
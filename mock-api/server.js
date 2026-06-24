import express from 'express'
import { WebSocketServer } from 'ws'
import { createServer } from 'http'

const app = express()
const server = createServer(app)
const wss = new WebSocketServer({ server })

const ASSET_PAIRS = ['BTC/USD', 'ETH/USD', 'XLM/USD', 'SOL/USD', 'ARB/USD', 'LINK/USD']

function randomPrice(base) {
  return Number((base + (Math.random() - 0.5) * base * 0.02).toFixed(2))
}

function generatePrice(pair) {
  const bases = { 'BTC/USD': 65000, 'ETH/USD': 3500, 'XLM/USD': 0.12, 'SOL/USD': 140, 'ARB/USD': 0.8, 'LINK/USD': 14 }
  const base = bases[pair] || 100
  const price = randomPrice(base)
  return {
    assetPair: pair,
    price,
    timestamp: Date.now(),
    confidence: Number((0.85 + Math.random() * 0.15).toFixed(4)),
    sources: ['chainlink', 'redstone', 'band', 'reflector'],
  }
}

app.get('/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: Date.now() })
})

app.get('/api/prices', (_req, res) => {
  const prices = ASSET_PAIRS.map(generatePrice)
  res.json(prices)
})

app.get('/api/prices/:pair', (req, res) => {
  const pair = req.params.pair.toUpperCase()
  if (!ASSET_PAIRS.includes(pair)) {
    return res.status(404).json({ error: 'Pair not found' })
  }
  res.json(generatePrice(pair))
})

app.get('/api/prices/:pair/history', (req, res) => {
  const pair = req.params.pair.toUpperCase()
  const now = Date.now()
  const history = Array.from({ length: 100 }, (_, i) => ({
    price: randomPrice(100),
    timestamp: now - i * 60_000,
    confidence: 0.95,
    sources: ['chainlink', 'redstone', 'band', 'reflector'],
  }))
  res.json({ pair, history })
})

wss.on('connection', (ws) => {
  ws.send(JSON.stringify({ type: 'price_update', ...generatePrice('BTC/USD') }))

  const interval = setInterval(() => {
    const pair = ASSET_PAIRS[Math.floor(Math.random() * ASSET_PAIRS.length)]
    ws.send(JSON.stringify({ type: 'price_update', ...generatePrice(pair) }))
  }, 5000)

  ws.on('close', () => clearInterval(interval))
})

const PORT = 3000
server.listen(PORT, () => {
  console.log(`Mock API running on http://localhost:${PORT}`)
})

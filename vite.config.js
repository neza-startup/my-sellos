import { fileURLToPath } from 'node:url'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig, loadEnv } from 'vite'
import { MESSAGES } from './src/mysellos/lead.js'
import { handleLeadRequest } from './src/mysellos/leadDelivery.js'

const root = fileURLToPath(new URL('.', import.meta.url))

function readBody(req, limit = 8000) {
  return new Promise((resolveBody, reject) => {
    const chunks = []
    let size = 0
    let settled = false
    const fail = (error) => {
      if (settled) return
      settled = true
      reject(error)
    }
    const ok = (value) => {
      if (settled) return
      settled = true
      resolveBody(value)
    }
    req.on('data', (chunk) => {
      size += chunk.length
      if (size > limit) {
        fail(Object.assign(new Error('too_large'), { code: 'TOO_LARGE' }))
        req.destroy()
        return
      }
      chunks.push(chunk)
    })
    req.on('end', () => ok(Buffer.concat(chunks).toString('utf8')))
    req.on('error', () => fail(Object.assign(new Error('read_error'), { code: 'READ' })))
  })
}

function mysellosLeadDevPlugin() {
  const attach = (middlewares, mode) => {
    middlewares.use((req, res, next) => {
      const path = (req.url || '').split('?')[0]
      if (path !== '/api/mysellos-lead') return next()

      const send = (status, body) => {
        res.statusCode = status
        res.setHeader('Content-Type', 'application/json; charset=utf-8')
        res.setHeader('Cache-Control', 'no-store')
        if (status === 405) res.setHeader('Allow', 'POST')
        res.end(JSON.stringify(body))
      }

      readBody(req)
        .then(async (raw) => {
          const fileEnv = loadEnv(mode, root, '')
          const result = await handleLeadRequest({
            method: req.method,
            contentType: req.headers['content-type'],
            origin: req.headers.origin,
            body: raw,
            env: { ...fileEnv, ...process.env },
          })
          send(result.status, result.body)
        })
        .catch((error) => {
          if (error?.code === 'TOO_LARGE') {
            send(413, { ok: false, error: MESSAGES.large })
            return
          }
          console.error('mysellos lead dev endpoint failed')
          send(500, { ok: false, error: MESSAGES.unavailable })
        })
    })
  }

  return {
    name: 'mysellos-lead-dev',
    configureServer(server) {
      attach(server.middlewares, server.config.mode)
    },
    configurePreviewServer(server) {
      attach(server.middlewares, server.config.mode)
    },
  }
}

export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    mysellosLeadDevPlugin(),
  ],
})

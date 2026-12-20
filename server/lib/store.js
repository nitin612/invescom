// A small JSON file store for orders and enquiries.
// Good enough for launch volumes on a single server. Swap for a real database (Postgres, SQLite)
// before running more than one server instance, because each instance would keep its own file.

import { mkdir, readFile, rename, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { config } from '../config.js'

const cache = new Map()
const queues = new Map()

const fileFor = (name) => path.join(config.dataDir, `${name}.json`)

async function load(name) {
  if (cache.has(name)) return cache.get(name)
  let rows = {}
  try {
    rows = JSON.parse(await readFile(fileFor(name), 'utf8'))
  } catch (err) {
    if (err.code !== 'ENOENT') throw err
  }
  cache.set(name, rows)
  return rows
}

async function persist(name) {
  await mkdir(config.dataDir, { recursive: true })
  const file = fileFor(name)
  const tmp = `${file}.${process.pid}.tmp`
  await writeFile(tmp, JSON.stringify(cache.get(name), null, 2))
  await rename(tmp, file)
}

// Run writes to one collection one at a time, so two requests cannot overwrite each other.
function serial(name, fn) {
  const prev = queues.get(name) || Promise.resolve()
  const next = prev.then(fn, fn)
  queues.set(
    name,
    next.catch(() => {}),
  )
  return next
}

export function collection(name) {
  return {
    async get(id) {
      const rows = await load(name)
      return rows[id] ? structuredClone(rows[id]) : null
    },
    insert(id, row) {
      return serial(name, async () => {
        const rows = await load(name)
        if (rows[id]) throw new Error(`${name} ${id} already exists`)
        rows[id] = { ...row, id, createdAt: new Date().toISOString() }
        await persist(name)
        return structuredClone(rows[id])
      })
    },
    // `fn` receives the current row and returns the changes to merge. Return null to change nothing.
    update(id, fn) {
      return serial(name, async () => {
        const rows = await load(name)
        if (!rows[id]) return null
        const changes = await fn(structuredClone(rows[id]))
        if (changes) {
          rows[id] = { ...rows[id], ...changes, updatedAt: new Date().toISOString() }
          await persist(name)
        }
        return structuredClone(rows[id])
      })
    },
  }
}

export const orders = collection('orders')
export const enquiries = collection('enquiries')

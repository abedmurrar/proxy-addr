'use strict'

// The fork against proxy-addr 2.0.8 on the same calls: operations per
// second for each, and the ratio. Run with `npm run bench`. CI writes the
// table to the job summary. The calls are upstream's benchmarks: compiling a
// trust setting, and matching with one subnet, several, and a function.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('proxy-addr-2.0.8')

function fakerequest(header) {
  return { headers: { 'x-forwarded-for': header }, socket: { remoteAddress: '127.0.0.1' } }
}

const req = fakerequest('192.168.0.1, 10.0.0.1')
const req6 = fakerequest('fe80::1, ::ffff:10.0.0.1')
const compiled = (m, setting) => {
  const key = setting.join(',')
  const cache = compiled.cache.get(m) || new Map()
  compiled.cache.set(m, cache)
  if (!cache.has(key)) cache.set(key, m.compile(setting))
  return cache.get(key)
}
compiled.cache = new Map()

const cases = {
  'compile, loopback': (m) => m.compile('loopback'),
  'compile, three ranges': (m) => m.compile(['loopback', 'linklocal', 'uniquelocal']),
  'match, one IPv4 subnet': (m) => m(req, compiled(m, ['10.0.0.0/8'])),
  'match, IPv4 netmask': (m) => m(req, compiled(m, ['10.0.0.0/255.0.0.0'])),
  'match, several subnets': (m) => m(req, compiled(m, ['loopback', 'uniquelocal'])),
  'match, IPv6 and mapped': (m) => m(req6, compiled(m, ['fe80::/10', '::ffff:10.0.0.0/104'])),
  'match, trust function': (m) => m(req, () => true),
  'all, uniquelocal': (m) => m.all(req, compiled(m, ['uniquelocal']))
}

async function main() {
  for (const fn of Object.values(cases)) {
    const ours = fn(fork)
    const theirs = fn(reference)
    if (typeof ours !== 'function' && JSON.stringify(ours) !== JSON.stringify(theirs)) {
      throw new Error('different results')
    }
  }

  const rows = []
  for (const [name, fn] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.0.8', () => fn(reference))
    bench.add('fork', () => fn(fork))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 2.0.8 (ops/s) | fork (ops/s) | fork / 2.0.8 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()

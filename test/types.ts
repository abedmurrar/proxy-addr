// The hand-written index.d.ts and the implementation's types must describe
// the same functions: each is assignable to the other.
import type { IncomingMessage } from 'node:http'
import proxyaddr = require('..')
import implementation = require('../src/index')

const a: typeof implementation = proxyaddr
const b: typeof proxyaddr = implementation
const all1: typeof implementation.all = proxyaddr.all
const all2: typeof proxyaddr.all = implementation.all
const compile1: typeof implementation.compile = proxyaddr.compile
const compile2: typeof proxyaddr.compile = implementation.compile
void [a, b, all1, all2, compile1, compile2]

const address1: implementation.Address = 'loopback' as proxyaddr.Address
const address2: proxyaddr.Address = 'loopback' as implementation.Address
void [address1, address2]

// what code typed against @types/proxy-addr writes (Express among it)
declare const req: IncomingMessage
const trust = proxyaddr.compile(['loopback', '10.0.0.0/8'])
const ip: string = proxyaddr(req, trust)
const ips: string[] = proxyaddr.all(req, 'uniquelocal')
const all: string[] = proxyaddr.all(req)
const trusted: boolean = trust('10.0.0.1', 0)
void [ip, ips, all, trusted]

// @ts-expect-error trust is required
proxyaddr(req)
// @ts-expect-error compile takes addresses
proxyaddr.compile(1)

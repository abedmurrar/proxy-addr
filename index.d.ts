// Hand-written, because tsc emits no declarations for a CommonJS
// `module.exports =` file. test/types.ts checks it against src/index.ts.
// The shape is that of @types/proxy-addr 2.0 (DefinitelyTyped, MIT), so code
// typed against @types/proxy-addr compiles unchanged.

import type { IncomingMessage } from 'node:http'

export = proxyAddr

/**
 * The address of the request: the furthest address that every proxy before
 * it trusts.
 * @throws TypeError when `req` or `trust` is missing, or `trust` can't be
 * compiled.
 */
declare function proxyAddr(
  req: IncomingMessage,
  trust: proxyAddr.Address | proxyAddr.Address[] | ((addr: string, i: number) => boolean)
): string

declare namespace proxyAddr {
  /** Every address of the request, stopping at the first one not trusted. */
  function all(
    req: IncomingMessage,
    trust?: Address | Address[] | ((addr: string, i: number) => boolean)
  ): string[]
  /** Compiles addresses, ranges and range names into a trust function. */
  function compile(val: Address | Address[]): (addr: string, i: number) => boolean

  type Address = 'loopback' | 'linklocal' | 'uniquelocal' | string
}

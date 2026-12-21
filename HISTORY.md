2.0.9-fork.0 / unreleased
=========================

  * Fork of proxy-addr 2.0.8 (jshttp/proxy-addr, by Douglas Christopher
    Wilson and contributors) at abedmurrar/proxy-addr, with the same
    results, the same errors, the same request reads and the same trust
    function calls
  * Strict TypeScript in `src/`, compiled by tsc to CommonJS `index.js`
    (`module.exports` is the `proxyaddr` function with `all` and `compile`,
    as in 2.0.8, with no `__esModule` marker), and a hand-written
    `index.d.ts` in the shape of `@types/proxy-addr` 2.0
  * `var` is `const` and `let`. As in 2.0.8, `isValid` and `parse` are
    ipaddr.js's when the module loads, and any entry of a trust array is
    looked up as a range name
  * The two `toIPv4Address()` conversions in the trust functions that
    2.0.8 can't reach, since it makes mapped candidates IPv4 first, are
    left out; the results are the same
  * Requires Node.js 22 or newer
  * Tests: 2.0.8's mocha suite on `node:test`, plus a property test against
    proxy-addr 2.0.8
  * CI: Node.js 22, 24 and 26 on Linux and Windows, 100% coverage, lint,
    types, and a tinybench benchmark against 2.0.8
  * Tooling: Biome, TypeScript 7; mocha, nyc, eslint, `benchmark` and
    `deep-equal` are gone

2.0.8
=====

  * Fix [CVE-2026-90711](https://www.cve.org/CVERecord?id=CVE-2026-90711) ([GHSA-jqcg-44mw-7w3h](https://github.com/jshttp/proxy-addr/security/advisories/GHSA-jqcg-44mw-7w3h))


2.0.7
=====

  * deps: forwarded@0.2.0
    - Use `req.socket` over deprecated `req.connection`

2.0.6
=====

  * deps: ipaddr.js@1.9.1

2.0.5
=====

  * deps: ipaddr.js@1.9.0

2.0.4
=====

  * deps: ipaddr.js@1.8.0

2.0.3
=====

  * deps: ipaddr.js@1.6.0

2.0.2
=====

  * deps: forwarded@~0.1.2
    - perf: improve header parsing
    - perf: reduce overhead when no `X-Forwarded-For` header

2.0.1
=====

  * deps: forwarded@~0.1.1
    - Fix trimming leading / trailing OWS
    - perf: hoist regular expression
  * deps: ipaddr.js@1.5.2

2.0.0
=====

  * Drop support for Node.js below 0.10

1.1.5
=====

  * Fix array argument being altered
  * deps: ipaddr.js@1.4.0

1.1.4
=====

  * deps: ipaddr.js@1.3.0

1.1.3
=====

  * deps: ipaddr.js@1.2.0

1.1.2
=====

  * deps: ipaddr.js@1.1.1
    - Fix IPv6-mapped IPv4 validation edge cases

1.1.1
=====

  * Fix regression matching mixed versions against multiple subnets

1.1.0
=====

  * Fix accepting various invalid netmasks
    - IPv4 netmasks must be contingous
    - IPv6 addresses cannot be used as a netmask
  * deps: ipaddr.js@1.1.0

1.0.10
======

  * deps: ipaddr.js@1.0.5
    - Fix regression in `isValid` with non-string arguments

1.0.9
=====

  * deps: ipaddr.js@1.0.4
    - Fix accepting some invalid IPv6 addresses
    - Reject CIDRs with negative or overlong masks
  * perf: enable strict mode

1.0.8
=====

  * deps: ipaddr.js@1.0.1

1.0.7
=====

  * deps: ipaddr.js@0.1.9
    - Fix OOM on certain inputs to `isValid`

1.0.6
=====

  * deps: ipaddr.js@0.1.8

1.0.5
=====

  * deps: ipaddr.js@0.1.6

1.0.4
=====

  * deps: ipaddr.js@0.1.5
    - Fix edge cases with `isValid`

1.0.3
=====

  * Use `forwarded` npm module

1.0.2
=====

  * Fix a global leak when multiple subnets are trusted
  * Support Node.js 0.6
  * deps: ipaddr.js@0.1.3

1.0.1
=====

  * Fix links in npm package

1.0.0
=====

  * Add `trust` argument to determine proxy trust on
    * Accepts custom function
    * Accepts IPv4/IPv6 address(es)
    * Accepts subnets
    * Accepts pre-defined names
  * Add optional `trust` argument to `proxyaddr.all` to
    stop at first untrusted
  * Add `proxyaddr.compile` to pre-compile `trust` function
    to make subsequent calls faster

0.0.1
=====

  * Fix bad npm publish

0.0.0
=====

  * Initial release

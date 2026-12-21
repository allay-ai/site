// Run with `pnpm test` (node --test). Node runs this TypeScript as it is and
// provides the same fetch, Request, and Response the Worker gets.

import assert from 'node:assert/strict'
import { afterEach, describe, it } from 'node:test'
import worker, {
  clientResponse,
  type Env,
  isBackendPath,
  localeRedirect,
  normalizedPath,
  originRequest,
  payTarget,
  releaseAsset,
  withLegalNotice,
  withRange,
} from './index.ts'

const origin = 'https://origin.allay.chat'

function env(): Env & { assetPaths: string[] } {
  const assetPaths: string[] = []
  return {
    ORIGIN: `${origin}/`,
    assetPaths,
    ASSETS: {
      async fetch(request: Request) {
        assetPaths.push(new URL(request.url).pathname)
        return new Response('asset')
      },
    },
  }
}

const realFetch = globalThis.fetch
afterEach(() => {
  globalThis.fetch = realFetch
})

/** Replaces fetch with a handler and returns the requests it saw. */
function stubOrigin(handler: (request: Request) => Response | Promise<Response>): Request[] {
  const seen: Request[] = []
  globalThis.fetch = (async (input: RequestInfo | URL) => {
    const request = input as Request
    seen.push(request)
    return handler(request)
  }) as typeof fetch
  return seen
}

describe('isBackendPath', () => {
  it('takes the API, the admin panel, and the server control panel', () => {
    for (const path of [
      '/api',
      '/api/health',
      '/api/v2/chat',
      '/api/telegram/webhook',
      '/admin',
      '/admin/',
      '/admin/settings',
      '/panel',
      '/panel/',
      '/panel/enter',
      '/panel/assets/index-1a2b3c.js',
    ]) {
      assert.equal(isBackendPath(path), true, path)
    }
  })

  it('leaves pages alone', () => {
    for (const path of [
      '/',
      '/wiki/',
      '/apis',
      '/administration',
      '/panels/',
      '/ru/panel/',
      '/ru/',
      '/assets/x.js',
    ]) {
      assert.equal(isBackendPath(path), false, path)
    }
  })
})

describe('releaseAsset', () => {
  it('maps the latest jar and a pinned one to GitHub', () => {
    assert.equal(
      releaseAsset('/download/allay-fabric.jar'),
      'https://github.com/allay-ai/minecraft/releases/latest/download/allay-fabric.jar',
    )
    assert.equal(
      releaseAsset('/download/allay-spigot-6.11.0.jar'),
      'https://github.com/allay-ai/minecraft/releases/download/v6.11.0/allay-spigot-6.11.0.jar',
    )
  })

  it('takes nothing else', () => {
    for (const path of [
      '/download/',
      '/download/allay-forge.jar',
      '/download/../x.jar',
      '/download/allay-spigot.jar/x',
    ]) {
      assert.equal(releaseAsset(path), null, path)
    }
  })
})

describe('download', () => {
  it('follows GitHub itself and answers with the jar and small headers', async () => {
    const seen = stubOrigin(
      () =>
        new Response('jar bytes', {
          headers: { 'content-length': '9', 'set-cookie': 'logged_in=no' },
        }),
    )
    const response = await worker.fetch(
      new Request('https://allay.chat/download/allay-neoforge.jar'),
      env(),
    )
    assert.equal(response.status, 200)
    assert.equal(await response.text(), 'jar bytes')
    assert.equal(response.headers.get('content-type'), 'application/java-archive')
    assert.equal(
      response.headers.get('content-disposition'),
      'attachment; filename="allay-neoforge.jar"',
    )
    assert.equal(response.headers.get('content-length'), '9')
    assert.equal(response.headers.get('set-cookie'), null)
    assert.equal(
      seen[0].url,
      'https://github.com/allay-ai/minecraft/releases/latest/download/allay-neoforge.jar',
    )
    assert.equal(seen[0].redirect, 'follow')
  })

  it('says 404 for a version GitHub doesn’t have', async () => {
    stubOrigin(() => new Response('Not Found', { status: 404 }))
    const response = await worker.fetch(
      new Request('https://allay.chat/download/allay-spigot-1.0.0.jar'),
      env(),
    )
    assert.equal(response.status, 404)
    assert.equal(response.headers.get('cache-control'), 'no-store')
  })

  it('refuses anything but GET and HEAD', async () => {
    stubOrigin(() => new Response('jar'))
    const response = await worker.fetch(
      new Request('https://allay.chat/download/allay-spigot.jar', { method: 'POST' }),
      env(),
    )
    assert.equal(response.status, 405)
  })
})

describe('originRequest', () => {
  it('keeps method, path, query, body, and headers, and sets the forwarding ones', async () => {
    const incoming = new Request('https://allay.chat/api/v2/chat?x=1', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: 'Bearer license',
        'cf-connecting-ip': '203.0.113.7',
        'x-forwarded-for': '10.0.0.1',
        'x-real-ip': '10.0.0.2',
        connection: 'keep-alive, x-private',
        'x-private': 'secret',
        'keep-alive': 'timeout=5',
      },
      body: '{"message":"hi"}',
    })
    const out = originRequest(incoming, origin)
    assert.equal(out.url, `${origin}/api/v2/chat?x=1`)
    assert.equal(out.method, 'POST')
    assert.equal(out.redirect, 'manual')
    assert.equal(await out.text(), '{"message":"hi"}')
    assert.equal(out.headers.get('authorization'), 'Bearer license')
    assert.equal(out.headers.get('content-type'), 'application/json')
    assert.equal(out.headers.get('x-forwarded-for'), '203.0.113.7')
    assert.equal(out.headers.get('x-real-ip'), '203.0.113.7')
    assert.equal(out.headers.get('x-forwarded-host'), 'allay.chat')
    assert.equal(out.headers.get('x-forwarded-proto'), 'https')
    assert.equal(out.headers.get('keep-alive'), null)
    assert.equal(out.headers.get('x-private'), null)
  })

  it('drops forwarding headers a client made up when Cloudflare names no address', () => {
    const out = originRequest(
      new Request('https://allay.chat/admin', { headers: { 'x-forwarded-for': '1.2.3.4' } }),
      origin,
    )
    assert.equal(out.headers.get('x-forwarded-for'), null)
    assert.equal(out.headers.get('x-real-ip'), null)
  })
})

describe('clientResponse', () => {
  it('points redirects to the origin back at allay.chat', () => {
    const response = clientResponse(
      new Response(null, { status: 302, headers: { location: `${origin}/admin/login` } }),
      origin,
      'https://allay.chat',
    )
    assert.equal(response.status, 302)
    assert.equal(response.headers.get('location'), 'https://allay.chat/admin/login')
  })

  it('marks event streams as not to be buffered', () => {
    const response = clientResponse(
      new Response('data: x\n\n', { headers: { 'content-type': 'text/event-stream' } }),
      origin,
      'https://allay.chat',
    )
    assert.equal(response.headers.get('cache-control'), 'no-cache, no-transform')
  })
})

describe('fetch', () => {
  it('serves pages from the assets without touching the origin', async () => {
    const seen = stubOrigin(() => new Response('origin'))
    const bindings = env()
    const response = await worker.fetch(new Request('https://allay.chat/wiki/'), bindings)
    assert.equal(await response.text(), 'asset')
    assert.deepEqual(bindings.assetPaths, ['/wiki/'])
    assert.equal(seen.length, 0)
  })

  it('passes the origin’s status and JSON errors through', async () => {
    stubOrigin(() =>
      Response.json({ error: { code: 'QUEUE_ERROR', message: 'busy' } }, { status: 503 }),
    )
    const response = await worker.fetch(
      new Request('https://allay.chat/api/v2/chat', { method: 'POST', body: '{}' }),
      env(),
    )
    assert.equal(response.status, 503)
    assert.deepEqual(await response.json(), { error: { code: 'QUEUE_ERROR', message: 'busy' } })
  })

  it('turns an unreachable origin into a plain 502 the plugin retries', async () => {
    stubOrigin(
      () =>
        new Response('<html>1033</html>', {
          status: 530,
          headers: { 'content-type': 'text/html' },
        }),
    )
    const response = await worker.fetch(new Request('https://allay.chat/api/health'), env())
    assert.equal(response.status, 502)
    assert.match(response.headers.get('content-type') ?? '', /text\/plain/)

    stubOrigin(() => {
      throw new TypeError('fetch failed')
    })
    const failed = await worker.fetch(new Request('https://allay.chat/api/health'), env())
    assert.equal(failed.status, 502)
  })

  it('streams an event stream chunk by chunk', async () => {
    const encoder = new TextEncoder()
    let release: () => void = () => {}
    const secondChunk = new Promise<void>((resolve) => {
      release = resolve
    })
    stubOrigin(
      () =>
        new Response(
          new ReadableStream({
            async start(controller) {
              controller.enqueue(encoder.encode('event: text\ndata: "Hel"\n\n'))
              await secondChunk
              controller.enqueue(encoder.encode('event: text\ndata: "lo"\n\n'))
              controller.close()
            },
          }),
          { headers: { 'content-type': 'text/event-stream' } },
        ),
    )
    const response = await worker.fetch(
      new Request('https://allay.chat/api/v2/chat', { method: 'POST', body: '{}' }),
      env(),
    )
    const reader = (response.body as ReadableStream<Uint8Array>).getReader()
    const decoder = new TextDecoder()
    // The first event arrives while the origin still holds the second back.
    const first = await reader.read()
    assert.equal(decoder.decode(first.value), 'event: text\ndata: "Hel"\n\n')
    release()
    const second = await reader.read()
    assert.equal(decoder.decode(second.value), 'event: text\ndata: "lo"\n\n')
    assert.equal((await reader.read()).done, true)
  })
})

describe('withLegalNotice', () => {
  const page = () =>
    new Response('<html><body><div id="root">page</div></body></html>', {
      headers: { 'content-type': 'text/html; charset=utf-8', etag: '"abc"' },
    })
  const from = (country: string) =>
    new Request('https://allay.chat/privacy/', { headers: { 'cf-ipcountry': country } })
  const withNotice = { ...env(), LEGAL_NOTICE: 'Name <Surname>, NIE X0000000X, Street 1, Madrid' }

  it('adds the escaped line at the end of the page for visitors from Spain', async () => {
    const response = await withLegalNotice(page(), from('ES'), withNotice)
    const html = await response.text()
    assert.match(
      html,
      /<\/div><p class="legal-notice" lang="es">Name &lt;Surname&gt;, NIE X0000000X, Street 1, Madrid<\/p><\/body>/,
    )
    assert.equal(response.headers.get('cache-control'), 'private, no-cache')
    assert.equal(response.headers.get('vary'), 'cf-ipcountry')
    assert.equal(response.headers.get('etag'), null)
  })

  it('leaves the page alone for other countries, but keeps it out of shared caches', async () => {
    const response = await withLegalNotice(page(), from('FR'), withNotice)
    assert.doesNotMatch(await response.text(), /legal-notice/)
    assert.equal(response.headers.get('vary'), 'cf-ipcountry')
    assert.equal(response.headers.get('cache-control'), 'private, no-cache')
  })

  it('shows nothing and changes nothing without the secret', async () => {
    const original = page()
    const response = await withLegalNotice(original, from('ES'), env())
    assert.equal(response, original)
    assert.doesNotMatch(await response.text(), /legal-notice/)
  })

  it('never touches what isn\u2019t a page', async () => {
    const script = new Response('x', { headers: { 'content-type': 'text/javascript' } })
    assert.equal(await withLegalNotice(script, from('ES'), withNotice), script)
  })

  it('adds it to pages the Worker serves from the assets', async () => {
    const pages = {
      ...withNotice,
      ASSETS: { fetch: async () => page() },
    }
    const response = await worker.fetch(from('ES'), pages)
    assert.match(await response.text(), /legal-notice/)
  })
})

describe('localeRedirect', () => {
  const visit = (country: string, headers: Record<string, string> = {}, path = '/') =>
    new Request(`https://allay.chat${path}`, {
      headers: { 'cf-ipcountry': country, 'sec-fetch-site': 'none', ...headers },
    })

  it('opens the Russian page for a visitor from Russia', () => {
    const response = localeRedirect(visit('RU'))
    assert.equal(response?.status, 302)
    assert.equal(response?.headers.get('location'), '/ru/')
    assert.equal(response?.headers.get('cache-control'), 'private, no-store')
  })

  it('opens the Spanish page for Spain and Latin America, keeping the query', () => {
    assert.equal(localeRedirect(visit('ES'))?.headers.get('location'), '/es/')
    assert.equal(
      localeRedirect(
        new Request('https://allay.chat/?ref=x', { headers: { 'cf-ipcountry': 'MX' } }),
      )?.headers.get('location'),
      '/es/?ref=x',
    )
  })

  it('leaves other countries, Ukraine included, on the English page', () => {
    assert.equal(localeRedirect(visit('US')), null)
    assert.equal(localeRedirect(visit('UA')), null)
    assert.equal(localeRedirect(new Request('https://allay.chat/')), null)
  })

  it('never redirects a move inside the site, or any page but /', () => {
    assert.equal(localeRedirect(visit('RU', { 'sec-fetch-site': 'same-origin' })), null)
    assert.equal(localeRedirect(visit('RU', { referer: 'https://allay.chat/ru/' })), null)
    assert.equal(localeRedirect(visit('RU', {}, '/wiki/')), null)
    assert.equal(localeRedirect(visit('RU', {}, '/es/')), null)
  })

  it('runs before the assets in the Worker', async () => {
    const bindings = env()
    const response = await worker.fetch(visit('BY'), bindings)
    assert.equal(response.status, 302)
    assert.deepEqual(bindings.assetPaths, [])
  })
})

describe('withRange', () => {
  const video = () =>
    new Response(new Uint8Array([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]), {
      headers: { 'content-type': 'video/mp4', 'content-length': '10' },
    })
  const asking = (range?: string) =>
    new Request('https://allay.chat/shots/en/status.mp4', {
      headers: range ? { range } : {},
    })

  it('answers a range with 206 and just those bytes', async () => {
    const response = await withRange(video(), asking('bytes=2-4'))
    assert.equal(response.status, 206)
    assert.equal(response.headers.get('content-range'), 'bytes 2-4/10')
    assert.equal(response.headers.get('content-length'), '3')
    assert.deepEqual([...new Uint8Array(await response.arrayBuffer())], [2, 3, 4])
  })

  it('answers open and suffix ranges', async () => {
    const open = await withRange(video(), asking('bytes=7-'))
    assert.equal(open.headers.get('content-range'), 'bytes 7-9/10')
    const suffix = await withRange(video(), asking('bytes=-3'))
    assert.deepEqual([...new Uint8Array(await suffix.arrayBuffer())], [7, 8, 9])
  })

  it('ignores a range on HEAD, which only GET has', async () => {
    const head = new Response(null, { headers: { 'content-type': 'video/mp4' } })
    const request = new Request('https://allay.chat/shots/en/status.mp4', {
      method: 'HEAD',
      headers: { range: 'bytes=0-4' },
    })
    const response = await withRange(head, request)
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('accept-ranges'), 'bytes')
    assert.equal(response.headers.get('content-range'), null)
  })

  it('refuses a backwards or empty range with 416 and answers several as the whole file', async () => {
    for (const range of ['bytes=5-2', 'bytes=-0', 'bytes=99999999999999999999-']) {
      const response = await withRange(video(), asking(range))
      assert.equal(response.status, 416, range)
      assert.equal(response.headers.get('content-range'), 'bytes */10', range)
    }
    for (const range of ['bytes=0-1,4-5', 'items=0-1', 'bytes=a-b']) {
      const response = await withRange(video(), asking(range))
      assert.equal(response.status, 200, range)
      assert.equal((await response.arrayBuffer()).byteLength, 10, range)
    }
  })

  it('clamps a range past the end to the last byte', async () => {
    const response = await withRange(video(), asking('bytes=8-100'))
    assert.equal(response.status, 206)
    assert.equal(response.headers.get('content-range'), 'bytes 8-9/10')
  })

  it('refuses a range past the end with 416', async () => {
    const response = await withRange(video(), asking('bytes=20-30'))
    assert.equal(response.status, 416)
    assert.equal(response.headers.get('content-range'), 'bytes */10')
  })

  it('says it takes ranges on a whole answer, and leaves pages alone', async () => {
    const whole = await withRange(video(), asking())
    assert.equal(whole.status, 200)
    assert.equal(whole.headers.get('accept-ranges'), 'bytes')
    const page = new Response('x', { headers: { 'content-type': 'text/html' } })
    assert.equal(await withRange(page, asking('bytes=0-1')), page)
  })
})

describe('payTarget', () => {
  it('sends an old pay link to the panel’s enter page with the code after #', () => {
    assert.equal(payTarget('/pay/AbC_-123456789xy/'), '/panel/enter#claim=AbC_-123456789xy')
    assert.equal(payTarget('/ru/pay/AbC_-123456789xy/'), '/panel/enter#claim=AbC_-123456789xy')
    assert.equal(payTarget('/es/pay/x'), '/panel/enter#claim=x')
    assert.equal(payTarget('/pay/AbC/', '?checkout=chk_1'), '/panel/enter?checkout=chk_1#claim=AbC')
  })

  it('sends a pay link without a code to the panel', () => {
    for (const path of ['/pay/', '/pay', '/ru/pay/', '/es/pay']) {
      assert.equal(payTarget(path), '/panel/', path)
    }
  })

  it('leaves other paths alone', () => {
    for (const path of [
      '/de/pay/x/',
      '/pay/a/b/',
      '/pay/a.b/',
      '/pay/%2e%2e/',
      '/wiki/pay/x/',
      '/payment/',
    ]) {
      assert.equal(payTarget(path), null, path)
    }
  })
})

describe('fetch of an old pay link', () => {
  it('redirects into the panel without a cache, a Referer, or an index', async () => {
    const seen = stubOrigin(() => new Response('origin'))
    const e = env()
    const response = await worker.fetch(
      new Request('https://allay.chat/ru/pay/AbC_-123456789xy/?checkout=chk_1'),
      e,
    )
    assert.equal(response.status, 302)
    assert.equal(
      response.headers.get('location'),
      '/panel/enter?checkout=chk_1#claim=AbC_-123456789xy',
    )
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert.equal(response.headers.get('referrer-policy'), 'no-referrer')
    assert.equal(response.headers.get('x-robots-tag'), 'noindex')
    assert.deepEqual(e.assetPaths, [])
    assert.equal(seen.length, 0)
  })
})

describe('fetch of the server control panel', () => {
  it('passes /panel/ and its assets to the origin', async () => {
    const seen = stubOrigin(
      () => new Response('panel', { headers: { 'content-type': 'text/html' } }),
    )
    const e = env()
    for (const path of ['/panel/', '/panel/enter', '/panel/assets/index-1a2b3c.js']) {
      const response = await worker.fetch(new Request(`https://allay.chat${path}`), e)
      assert.equal(await response.text(), 'panel', path)
    }
    assert.deepEqual(
      seen.map((request) => new URL(request.url).pathname),
      ['/panel/', '/panel/enter', '/panel/assets/index-1a2b3c.js'],
    )
    assert.deepEqual(e.assetPaths, [])
  })
})

describe('normalizedPath', () => {
  it('reads a path as Cloudflare’s URL normalization leaves it', () => {
    assert.equal(normalizedPath('//api/health'), '/api/health')
    assert.equal(normalizedPath('/api//v2///chat'), '/api/v2/chat')
    assert.equal(normalizedPath('/%61pi/health'), '/api/health')
    assert.equal(normalizedPath('/%70anel/'), '/panel/')
    assert.equal(normalizedPath('\\admin\\'), '/admin/')
    assert.equal(normalizedPath('/wiki/%2fx%3f'), '/wiki/%2Fx%3F')
    assert.equal(normalizedPath('/ru/'), '/ru/')
  })
})

describe('fetch, path by path', () => {
  const backend = [
    '/api',
    '/api/health',
    '//api/health',
    '/%61pi/health',
    '/admin',
    '/panel/',
    '/admin//x',
  ]
  const pages = [
    '/apis',
    '/apis/',
    '/API/health',
    '/administration',
    '/panels/',
    '/ru/panel/',
    '/ru/admin/',
    '/wiki/api/',
    '/es/',
  ]

  it('passes the backend’s paths to the origin, normalized as in production', async () => {
    const seen = stubOrigin(() => new Response('origin'))
    const e = env()
    for (const path of backend) {
      const response = await worker.fetch(new Request(`https://allay.chat${path}`), e)
      assert.equal(await response.text(), 'origin', path)
    }
    assert.deepEqual(
      seen.map((request) => new URL(request.url).pathname),
      ['/api', '/api/health', '/api/health', '/api/health', '/admin', '/panel/', '/admin/x'],
    )
    assert.deepEqual(e.assetPaths, [])
  })

  it('serves every other path from the assets', async () => {
    const seen = stubOrigin(() => new Response('origin'))
    const e = env()
    for (const path of pages) {
      const response = await worker.fetch(new Request(`https://allay.chat${path}`), e)
      assert.equal(await response.text(), 'asset', path)
    }
    assert.deepEqual(e.assetPaths, pages)
    assert.equal(seen.length, 0)
  })

  it('sends a jar, then a pay link, before the backend and the pages', async () => {
    stubOrigin(() => new Response('jar'))
    const e = env()
    const jar = await worker.fetch(new Request('https://allay.chat//download/allay-spigot.jar'), e)
    assert.equal(jar.headers.get('content-type'), 'application/java-archive')
    const pay = await worker.fetch(new Request('https://allay.chat/%70ay/AbC/'), e)
    assert.equal(pay.headers.get('location'), '/panel/enter#claim=AbC')
    assert.deepEqual(e.assetPaths, [])
  })

  it('passes a JSON 52x of the backend’s own untouched', async () => {
    stubOrigin(() => Response.json({ error: { code: 'X', message: 'y' } }, { status: 522 }))
    const response = await worker.fetch(new Request('https://allay.chat/api/health'), env())
    assert.equal(response.status, 522)
    assert.deepEqual(await response.json(), { error: { code: 'X', message: 'y' } })
  })
})

describe('the proxy’s headers', () => {
  it('drops a prefix or a Forwarded header the client made up, and overwrites the forwarded host', () => {
    const out = originRequest(
      new Request('https://allay.chat/admin/', {
        headers: {
          'x-forwarded-prefix': '/evil',
          forwarded: 'for=1.2.3.4;host=evil.example',
          'x-forwarded-host': 'evil.example',
          'x-forwarded-proto': 'http',
        },
      }),
      origin,
    )
    assert.equal(out.headers.get('x-forwarded-prefix'), null)
    assert.equal(out.headers.get('forwarded'), null)
    assert.equal(out.headers.get('x-forwarded-host'), 'allay.chat')
    assert.equal(out.headers.get('x-forwarded-proto'), 'https')
    assert.equal(out.headers.get('host'), null)
  })

  it('passes HEAD and GET without a body', () => {
    const out = originRequest(
      new Request('https://allay.chat/api/health', { method: 'HEAD' }),
      origin,
    )
    assert.equal(out.method, 'HEAD')
    assert.equal(out.body, null)
  })

  it('rewrites only a Location on the origin itself', () => {
    const at = (location: string) =>
      clientResponse(
        new Response(null, { status: 302, headers: { location } }),
        origin,
        'https://allay.chat',
      ).headers.get('location')
    assert.equal(at(origin), 'https://allay.chat')
    assert.equal(at(`${origin}?x=1`), 'https://allay.chat?x=1')
    assert.equal(at('/panel/'), '/panel/')
    assert.equal(at(`${origin}.example/x`), `${origin}.example/x`)
    assert.equal(at('https://polar.sh/checkout'), 'https://polar.sh/checkout')
  })

  it('keeps every cookie and the status, and drops hop-by-hop headers of the answer', () => {
    const headers = new Headers({
      connection: 'close, x-hop',
      'x-hop': '1',
      'keep-alive': 'timeout=5',
    })
    headers.append(
      'set-cookie',
      'allay_panel=a; Path=/api/panel; HttpOnly; Secure; SameSite=Strict',
    )
    headers.append('set-cookie', 'allay_admin=b; Path=/; HttpOnly; SameSite=Strict')
    const response = clientResponse(
      new Response('{}', { status: 201, headers }),
      origin,
      'https://allay.chat',
    )
    assert.equal(response.status, 201)
    assert.deepEqual(response.headers.getSetCookie(), [
      'allay_panel=a; Path=/api/panel; HttpOnly; Secure; SameSite=Strict',
      'allay_admin=b; Path=/; HttpOnly; SameSite=Strict',
    ])
    assert.equal(response.headers.get('x-hop'), null)
    assert.equal(response.headers.get('keep-alive'), null)
  })
})

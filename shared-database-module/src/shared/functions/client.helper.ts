/* Minimal client helpers: return only essential fields quickly. */

function safeHeader (headers: any, key: string): string {
  try {
    const value = headers?.[key]
    return typeof value === 'string' ? value : ''
  } catch {
    return ''
  }
}
export type ClientInfo = {
  domainName: string
  origin: string
  referer: string
  host: string
  xfHost: string
  xfProto: string
  clientIp: string
  xForwardedFor: string
  userAgent: string
  originalUrl: string
  secChUa: string
  secChUaPlatform: string
  secChUaMobile: string
}

export function getClientInfo (request: any): ClientInfo {
  const headers = request?.headers || {}
  const xfHost = safeHeader(headers, 'x-forwarded-host')
  const xfProto = safeHeader(headers, 'x-forwarded-proto')
  const host = (headers.host as string) || ''
  const origin = safeHeader(headers, 'origin')
  const referer = safeHeader(headers, 'referer') || safeHeader(headers, 'referrer')

  const base = origin || referer || (xfProto && xfHost ? `${xfProto}://${xfHost}` : (request?.protocol && host ? `${request.protocol}://${host}` : host))
  let domainName = ''
  try {
    if (base) {
      const u = new URL(base)
      domainName = u.hostname
    } else if (host) {
      domainName = host.split(':')[0]
    }
  } catch {
    domainName = host.split(':')[0] || ''
  }

  const xForwardedFor = safeHeader(headers, 'x-forwarded-for')
  const clientIp = (xForwardedFor.split(',')[0] || request?.ip || '').trim()
  const userAgent = safeHeader(headers, 'user-agent')
  const originalUrl = (request as any)?.originalUrl || request?.url || ''
  const secChUa = safeHeader(headers, 'sec-ch-ua')
  const secChUaPlatform = safeHeader(headers, 'sec-ch-ua-platform')
  const secChUaMobile = safeHeader(headers, 'sec-ch-ua-mobile')

  return { domainName, origin, referer, host, xfHost, xfProto, clientIp, xForwardedFor, userAgent, originalUrl, secChUa, secChUaPlatform, secChUaMobile }
}

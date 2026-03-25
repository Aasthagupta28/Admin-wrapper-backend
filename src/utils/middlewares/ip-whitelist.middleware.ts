// eslint-disable
import { Injectable, NestMiddleware } from '@nestjs/common'
import { Request, Response, NextFunction } from 'express'
import { ConfigService } from '@nestjs/config'

@Injectable()
export class IpWhitelistMiddleware implements NestMiddleware {
  private allowedIps: string[]
  private allowedHost: string

  constructor (private readonly configService: ConfigService) {
    // Fetch allowed IP and host from config
    this.allowedIps = this.configService.get<string[]>('server.allowedIps') || []
    this.allowedHost = this.configService.get<string>('server.allowedHost') || ''
  }

  use (req: Request, res: Response, next: NextFunction) {
    // Prefer the real frontend origin (website calling this API)
    // eslint-disable-next-line
    const originHeader = (req.headers.origin as string | undefined) ?? (req.headers.referer as string | undefined) ?? ''
    let frontendHost: string | null = null
    if (originHeader) {
      try {
        // eslint-disable-next-line
        // origin / referer will typically be like "https://ferriesingreece.com/..."
        frontendHost = new URL(originHeader).hostname
      } catch {
        frontendHost = null
      }
    }

    // Fallback to API host only if we cannot resolve a frontend host
    const apiHost = req.hostname || (req.headers.host as string | undefined) || null
    const host = frontendHost || apiHost
    // eslint-disable-next-line
    const clientIp = (req.headers['x-forwarded-for'] as string)?.split(',')[0].trim() || req.socket.remoteAddress?.replace('::ffff:', '') || ''

    if (this.allowedHost && host === this.allowedHost) {
      if (!this.allowedIps.includes(clientIp)) {
        return res.status(403).json({ message: 'Forbidden: IP not allowed' })
      }
    }

    next()
  }
}
// eslint-enable

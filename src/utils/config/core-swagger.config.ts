import { INestApplication } from '@nestjs/common'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import { NextFunction, Request, Response } from 'express'
import { ConfigService } from '@nestjs/config'

export function configureCoreSwagger (app: INestApplication, configService: ConfigService): void {
  app.use('/api-docs', (req: Request, res: Response, next: NextFunction) => {
    const auth = req.headers.authorization

    if (!auth) {
      res.setHeader('WWW-Authenticate', 'Basic realm="Restricted Area"')
      return res.status(401).send('Authentication required.')
    }

    const [scheme, encoded] = auth.split(' ')
    if (scheme !== 'Basic') {
      return res.status(401).send('Invalid authentication scheme.')
    }

    const decoded = Buffer.from(encoded, 'base64').toString('utf8')
    const [username, password] = decoded.split(':')

    if (username === configService.get<string>('swagger.username') && password === configService.get<string>('swagger.password')) {
      return next()
    }

    res.setHeader('WWW-Authenticate', 'Basic realm="Restricted Area"')
    return res.status(401).send('Access denied.')
  })

  const options = new DocumentBuilder()
    .setTitle('Admin Panel Backend Micro-service')
    .setDescription('Admin Panel Backend Micro-service APIs')
    .setVersion('1.0')
    .addCookieAuth('auth')
    .build()

  const document = SwaggerModule.createDocument(app, options)
  SwaggerModule.setup('api-docs', app, document)
}

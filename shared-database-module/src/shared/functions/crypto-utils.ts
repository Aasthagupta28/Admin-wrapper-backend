/* eslint-disable spellcheck/spell-checker */

import * as crypto from 'crypto'

export const decrypt = (cipherText, key, iv, tag) => {
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv)
  decipher.setAuthTag(Buffer.from(tag, 'hex'))

  let decrypted = decipher.update(cipherText, 'hex', 'utf8')
  decrypted += decipher.final('utf8')

  return decrypted
}

export const encrypt = (value, key, iv) => {
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv)

  let encrypted = cipher.update(value, 'utf8', 'hex')
  encrypted += cipher.final('hex')
  const tag = cipher.getAuthTag() // Authentication tag for GCM mode

  return JSON.stringify({ ciphertext: encrypted, tag: tag.toString('hex') })
}

import { ApiProperty } from '@nestjs/swagger'
import * as crypto from 'crypto'
import { AfterLoad, BeforeInsert, BeforeUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm'
import { BaseEntity } from '../../../../shared/entities/base-entity'
import { decrypt, encrypt } from '../../../../shared/functions/crypto-utils'
import { AggregatorCompanyCredentialMappings } from './aggregator-company-credential-mappings.entity'
@Entity({
  name: 'aggregator_credentials',
  schema: 'ferry_aggregator',
  comment: 'Store all credentials details for aggregators'
})
export class AggregatorCredentials extends BaseEntity {
  @ApiProperty({ example: 1 })
  @PrimaryGeneratedColumn()
    id: number

  @ApiProperty({ example: 123 })
  @Column({ type: 'int', comment: 'ID of the associated aggregator' })
    aggregator_id: number

  @ApiProperty({ example: 'Test Environment' })
  @Column({ type: 'varchar', comment: 'Name of the environment credentials entry' })
    enviorment: string

  @ApiProperty({ example: 'https://example.com/api/endpoint' })
  @Column({ type: 'varchar', comment: 'API endpoint for the aggregator' })
    endpoint: string

  @ApiProperty({ example: 'agency_code_123' })
  @Column({ type: 'varchar', nullable: true, comment: 'Agency code for the aggregator' })
    agency_code?: string | null

  @ApiProperty({ example: 'username_123' })
  @Column({ type: 'varchar', nullable: true, comment: 'Username for the agency' })
    agency_username?: string | null

  @ApiProperty({ example: 'password_123', description: 'Password for the agency' })
  @Column({ type: 'varchar', nullable: true, comment: 'Password for the agency' })
    agency_password?: string | null

  @ApiProperty({ example: 'signature_123' })
  @Column({ type: 'varchar', nullable: true, comment: 'Signature for the agency' })
    agency_signature?: string | null

  @ApiProperty({ example: 'session_id_123' })
  @Column({ type: 'varchar', nullable: true, comment: 'Session ID for the Cretus API' })
    cretus_session_id: string | null

  @ApiProperty({ example: 'd2d57c69383d92a6ad3e979e' })
  @Column({ type: 'varchar', comment: '(Initialization Vector) A randomly generated value 12 bytes ' })
    iv_key: string

  @OneToMany(() => AggregatorCompanyCredentialMappings, (mapping) => mapping.aggregator_credential)
    aggregator_company_credential_mappings?: AggregatorCompanyCredentialMappings[]

  @BeforeUpdate()
  @BeforeInsert()
  async encryptBeforeInsert () {
    const secretKey = Buffer.from(`${process.env.SECRET_ENCRYPTION_KEY}`, 'hex')
    const iv = crypto.randomBytes(12)

    // Encrypt fields asynchronously with a for...of loop
    for (const field of ['agency_code', 'agency_username', 'agency_password', 'agency_signature', 'cretus_session_id']) {
      if (this[field]) {
        this[field] = encrypt(this[field], secretKey, iv)
      }
    }
    // Convert iv to hex string for iv_key
    const ivKey = iv.toString('hex')
    // Set the iv_key property
    this.iv_key = ivKey
  }

  @AfterLoad()
  async decryptFields () {
    const secretKey = Buffer.from(`${process.env.SECRET_ENCRYPTION_KEY}`, 'hex')
    const iv = Buffer.from(this?.iv_key, 'hex')

    // Decrypt fields asynchronously with a for...of loop
    for (const field of ['agency_code', 'agency_username', 'agency_password', 'agency_signature', 'cretus_session_id']) {
      if (this[field]) {
        const { ciphertext, tag } = JSON.parse(this[field])
        this[field] = decrypt(ciphertext, secretKey, iv, tag)
      }
    }
  }
}

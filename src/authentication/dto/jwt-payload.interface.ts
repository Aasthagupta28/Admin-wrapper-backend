export interface JwtPayload {
  adminUserId: number
  email: string
  firstName?: string
  lastName?: string
  date: string
  is2faEnabled?: boolean
  is2faAuthenticated?: boolean
}

## Authentication Module

This document explains how authentication works in the admin panel backend: login, logout, JWT authorization, forgot/reset password, and 2FA.

---

## Architecture Overview

- **Framework**: NestJS
- **Module**: `AuthenticationModule`
  - **Controller**: `AuthenticationController`
  - **Service**: `AuthenticationService`
  - **Strategies**:
    - `JwtStrategy` – basic JWT authentication
    - `Jwt2faStrategy` – JWT authentication with 2FA enforcement
  - **Guards**:
    - `JwtAuthGuard` – uses `JwtStrategy`
    - `Jwt2faAuthGuard` – uses `Jwt2faStrategy`
  - **Repositories & Utilities**:
    - `AdminUsersRepository` – admin user lookup / password updates
    - `ResetPasswordRepository` – reset-password tokens
    - `SendEmailUtility` – e‑mails for reset password and 2FA
  - **DTOs / Payloads**:
    - `LoginDto`
    - `ResetPasswordDto`
    - `JwtPayload`

JWTs are issued by the backend and stored in a **signed, HTTP‑only cookie** named `auth` which holds `{ accessToken }`. All protected endpoints extract the token from this cookie and validate it through Passport strategies.

---

## Module Wiring

**File**: `src/authentication/authentication.module.ts`

- Imports:
  - `AdminUsersModule`
  - `JwtModule.registerAsync` configured with `jwt.secret` and `jwt.expireIn` from `ConfigService`
- Controllers:
  - `AuthenticationController`
- Providers:
  - `AuthenticationService`
  - `JwtStrategy`, `Jwt2faStrategy`
  - `AdminUsersRepository`, `ResetPasswordRepository`
  - `SendEmailUtility`

Once `AuthenticationModule` is imported into `AppModule`, its services, strategies and guards are available for use across the application.

---

## Data Contracts (Overview)

- **LoginDto**: request body for admin login (`src/authentication/dto/login.dto.ts`).
- **ResetPasswordDto**: request body for resetting password with UUID (`src/authentication/dto/reset-password.dto.ts`).
- **JwtPayload**: shape of the JWT payload used across strategies (`src/authentication/dto/jwt-payload.interface.ts`).

Detailed, line‑by‑line explanations of all three are in the **DTOs** section of the "Detailed Code Walkthrough" below.

---

## JWT & Cookie Handling

### Token Generation

**Method**: `AuthenticationService.generateJwtToken(user, res, is2faAuthenticated = false)`

- Builds a `JwtPayload` with:
  - `adminUserId`, `email`, `firstName`, `lastName` from the `AdminUsers` entity
  - `date = Date.now().toString()`
  - `is2faEnabled` from `user.is_2fa_enabled`
  - `is2faAuthenticated` from argument (default `false`)
- Signs the JWT using:
  - `secret: configService.get('jwt.secret')`
  - `expiresIn: Number(configService.get('jwt.expireIn'))` (seconds)
- Sets a signed, HTTP‑only cookie:
  - **name**: `auth`
  - **value**: `{ accessToken }`
  - **options** (production):
    - `signed: true`
    - `httpOnly: true`
    - `secure: true`
    - `domain: configService.get('jwt.domain')`
    - `sameSite: 'none'`
    - `path: '/'`
    - `maxAge: jwt.expireIn * 1000`

The controller methods only return basic user data (e.g. `email`); the actual session is represented by the cookie.

### JWT Validation (basic)

**File**: `src/authentication/jwt/jwt.strategy.ts`

- Extracts token from `request.signedCookies.auth.accessToken`.
- Verifies with `jwt.secret`.
- `validate(req, payload: JwtPayload)`:
  - Looks up user using `AdminUsersRepository.findAdminUser(payload.email, payload.adminUserId)`.
  - Returns the user object if found; otherwise returns `null` (authentication failure).

**Guard**: `JwtAuthGuard` (`src/authentication/jwt/jwt-auth.guard.ts`) extends `AuthGuard('jwt')`.

Use `@UseGuards(JwtAuthGuard)` on routes that require a basic authenticated session, but not necessarily 2FA.

### JWT Validation (with 2FA)

**File**: `src/authentication/jwt-2fa/jwt-2fa.strategy.ts`

- Same cookie‑based extraction and secret.
- `validate(req, payload: JwtPayload)`:
  - Finds user via `AdminUsersRepository.findAdminUser(payload.email)`.
  - If user exists and:
    - 2FA is **disabled** (`!user.is_2fa_enabled`) → allow
    - 2FA is **enabled** and `payload.is2faAuthenticated === true` → allow
  - Otherwise returns `null` (forbidden/unauthorized).

**Guard**: `Jwt2faAuthGuard` (`src/authentication/jwt-2fa/jwt-2fa-auth.guard.ts`) extends `AuthGuard('jwt-2fa')`.

Use `@UseGuards(Jwt2faAuthGuard)` for routes that must be accessed only by users who are either 2FA‑disabled or fully 2FA‑authenticated.

---

## Public Authentication APIs

All routes below live under `@Controller('authentication')` (base path `/authentication`).

Swagger metadata for these endpoints is defined in:

- `src/authentication/swagger.config.ts`
- `src/utils/constants/swagger/authentication.swagger.constants.ts`

### 1. Login

- **Route**: `POST /authentication/admin-login`
- **Body**: `LoginDto`
- **Guard**: none
- **Controller method**: `AuthenticationController.loginAdminUser()`
- **Service method**: `AuthenticationService.loginAdminUser(loginData, res)`
- **Response**:
  - JSON: `{ email: string }`
  - Side effect: sets `auth` cookie with JWT

**Flow**:

1. Look up admin user via `AdminUsersRepository.findAdminUser(email)`.
2. Validate password with `adminUser.validatePassword(password)`.
3. If invalid → `UnauthorizedException('Invalid User!')`.
4. If valid → call `generateJwtToken(adminUser, res)` and return `{ email }`.

Client must support cookies and send requests with credentials so that `auth` is stored.

### 2. Logout

- **Route**: `POST /authentication/admin-logout`
- **Guard**: `Jwt2faAuthGuard`
- **Controller method**: `AuthenticationController.logoutAdminUser()`
- **Service method**: `AuthenticationService.logoutAdminUser(res)`

**Flow**:

1. Guard checks that the user is properly authenticated (incl. 2FA rules).
2. `logoutAdminUser` clears the `auth` cookie with the same cookie options.
3. Returns `{}`.

There is no server‑side token blacklist; logout simply removes the cookie from the browser.

### 3. 2FA – Send Setup Email (verification code)

- **Route**: `POST /authentication/2fa/setup/send-code`
- **Guard**: `JwtAuthGuard`
- **Controller method**: `send2faSetupCode(@GET_USER() adminUser)`
- **Service method**: `send2faSetupCode(adminUser)`

**Flow**:

1. Fetch active user using `findRecordOrThrowError` on `AdminUsers`.
2. Generate a random 6‑digit verification code.
3. Store code in `email_2fa_setup_code` and save the user.
4. Send e‑mail via `SendEmailUtility.sendCodeToSetup2fa(email, code)`.
5. Return `{}`.

Client calls this when initiating 2FA setup and instructs the user to check e‑mail for the code.

### 4. 2FA – Generate Secret & QR Code

- **Route**: `POST /authentication/2fa/generate/:code`
- **Guard**: `JwtAuthGuard`
- **Params**: `code` (number) – the e‑mailed verification code
- **Controller method**: `generate2fa(@GET_USER() adminUser, @TypedParam('code') code)`
- **Service method**: `generateTwoFactorAuthenticationSecret(adminUser, code)`

**Flow**:

1. Load active admin user from DB.
2. Validate `code` against `email_2fa_setup_code`; if missing or mismatched → `UnauthorizedException('Invalid verification code to setting up 2FA')`.
3. Generate 2FA secret via `authenticator.generateSecret()`.
4. Build otpauth URL using `authenticator.keyuri(email, twoFA.appName, secret)`.
5. Save secret via `AdminUsersRepository.setTwoFactorAuthenticationSecret(secret, adminUser.id)`.
6. Return a QR code data URL generated by `toDataURL(otpAuthUrl)`.

Frontend should render the returned data URL as an image so users can scan it with an authenticator app.

### 5. 2FA – Authenticate

- **Route**: `POST /authentication/2fa/authenticate`
- **Guard**: `JwtAuthGuard`
- **Body**: `{ verification_code: string }`
- **Controller method**: `authenticate2fa(@GET_USER() adminUser, @TypedBody() authData, @Res() res)`
- **Service methods**:
  - `isTwoFactorAuthenticationCodeValid(code, user)`
  - `loginAdminUserWith2fa(adminUser, res)`

**Flow**:

1. Guard ensures the user is logged in with a basic JWT.
2. Validate code via `authenticator.verify({ token: code, secret: user.secret_2fa })`.
3. If invalid → `UnauthorizedException('Wrong authentication code')`.
4. If valid:
   - Set 2FA flag via `AdminUsersRepository.setTwoFactorAuthenticationFlag(true, adminUser.id)`.
   - Call `generateJwtToken(adminUser, res, true)` to issue a new JWT with `is2faAuthenticated = true`.
   - Return `{ email }`.

After this step, the user’s cookie contains a JWT that will satisfy `Jwt2faStrategy` for 2FA‑protected endpoints.

### 6. Forgot Password

- **Route**: `POST /authentication/forgot-password`
- **Guard**: none
- **Body**: `{ email: string }`
- **Controller method**: `forgotPassword(@TypedBody() { email })`
- **Service method**: `forgotPassword(email)`

**Flow**:

1. Look up active admin user via `AdminUsersRepository.findOne({ where: { email, status: adminUserStatus.Active } })`.
2. If not found → `NotFoundException('No user found with the provided email address.')`.
3. Generate `uuid` using `uuidv4()`.
4. Persist reset record via `ResetPasswordRepository.addOrUpdateResetPassword(adminUser.id, { admin_user_id, uuid, is_expired: false })`.
5. Build reset URL: `${frontend.url}/reset-password?uuid=${uuid}`.
6. Send e‑mail via `SendEmailUtility.sendResetPasswordLink(email, resetPasswordUrl)`.

Frontend only needs the e‑mail; the user receives the reset URL with `uuid` as a query parameter.

### 7. Reset Password

- **Route**: `POST /authentication/reset-password`
- **Guard**: none
- **Body**: `ResetPasswordDto`
- **Controller method**: `resetPassword(@TypedBody() resetPasswordData)`
- **Service method**: `resetPassword(uuid, newPassword)`

**Flow**:

1. Load reset record via `findRecordOrThrowError` on `ResetPasswords` with `uuid` and `is_expired: false`.
2. Compute token age as `now - resetPasswordRecord.updated_at`.
3. If age > 24 hours → `BadRequestException('The reset password token has expired.')`.
4. Else:
   - Update admin user password with `AdminUsersRepository.updatePassword(newPassword, admin_user_id)`.
   - Mark token expired via `ResetPasswordRepository.expireResetPassword(resetPasswordRecord)`.

Client is expected to:

1. Read `uuid` from the reset URL query string.
2. Collect and validate the new password.
3. Call the endpoint with `{ uuid, new_password }`.

---

## Guards & Route Protection Guidelines

- Use **`JwtAuthGuard`** (`AuthGuard('jwt')`) for:
  - General “logged‑in” routes
  - Pre‑2FA steps (e.g. sending 2FA code, generating QR)
- Use **`Jwt2faAuthGuard`** (`AuthGuard('jwt-2fa')`) for:
  - Sensitive routes that require full 2FA completion
  - Example: logout (`/authentication/admin-logout`)

When adding new endpoints, choose the appropriate guard based on whether the operation must respect 2FA.

---

## Extensibility Notes

- **Token lifetime**: controlled by `jwt.expireIn` in configuration; affects both JWT expiry and cookie `maxAge`.
- **Cookie behavior**: change `generateJwtToken` and `logoutAdminUser` in `AuthenticationService` to adjust domain, security, or same‑site behavior.
- **Server‑side revocation**: to support blacklisting, add a token store (DB or cache) and check it inside `JwtStrategy` / `Jwt2faStrategy.validate`.
- **Additional login methods (SSO/OAuth)**: implement additional Passport strategies and unify session behavior by issuing the same `auth` cookie with a compatible `JwtPayload`.
---

## Detailed Code Walkthrough

This section explains key authentication code in **small chunks**, followed by a detailed explanation of each line and condition.

### AuthenticationController

**File**: `src/authentication/authentication.controller.ts`

#### Class and constructor

```15:27:src/authentication/authentication.controller.ts
@ApiTags('Authentication')
@Controller('authentication')
export class AuthenticationController {
  // eslint-disable-next-line
  constructor(private readonly authenticationService: AuthenticationService) {}
```

- `@ApiTags('Authentication')`: groups the controller’s routes in Swagger under the "Authentication" tag.
- `@Controller('authentication')`: sets the URL prefix; all routes here start with `/authentication`.
- `export class AuthenticationController { ... }`: declares the NestJS controller class.
- `constructor(private readonly authenticationService: AuthenticationService) {}`:
  - Injects `AuthenticationService` via Nest’s DI.
  - `private readonly` means the reference cannot be reassigned after construction.

#### Login endpoint

```21:28:src/authentication/authentication.controller.ts
// Endpoint for login
@core.TypedRoute.Post('/admin-login')
@swagger.loginAdminUser()
@responseMessage(HTTP_RESPONSE_MESSAGE.LOGIN)
@HttpCode(HttpStatus.OK)
async loginAdminUser (@core.TypedBody() loginData: dto.LoginDto, @Res({ passthrough: true }) res: Response) {
  return await this.authenticationService.loginAdminUser(loginData, res)
}
```

- Comment describes the endpoint purpose.
- `@core.TypedRoute.Post('/admin-login')`:
  - Declares a POST route `/authentication/admin-login` using Nestia’s typed route decorator.
- `@swagger.loginAdminUser()`:
  - Applies shared Swagger decorators (operation summary, body schema `LoginDto`, OK response).
- `@responseMessage(HTTP_RESPONSE_MESSAGE.LOGIN)`:
  - Adds a standard, reusable response message (from `HTTP_RESPONSE_MESSAGE`) for this endpoint.
- `@HttpCode(HttpStatus.OK)`:
  - Ensures that a successful response uses HTTP 200.
- Method parameters:
  - `@core.TypedBody() loginData: dto.LoginDto`:
    - Binds the JSON body and enforces the `LoginDto` structure and validation.
  - `@Res({ passthrough: true }) res: Response`:
    - Injects the Express `Response`; `passthrough: true` means Nest will still handle the final response, but the service can set cookies on `res`.
- `return await this.authenticationService.loginAdminUser(loginData, res)`:
  - Delegates the actual login flow (validation, JWT creation, cookie setting) to `AuthenticationService.loginAdminUser`.

#### Logout endpoint

```30:37:src/authentication/authentication.controller.ts
// Endpoint for logout
@core.TypedRoute.Post('/admin-logout')
@swagger.logoutAdminUser()
@UseGuards(Jwt2faAuthGuard)
@responseMessage(HTTP_RESPONSE_MESSAGE.LOGOUT)
@HttpCode(HttpStatus.OK)
async logoutAdminUser (@Res({ passthrough: true }) res: Response) {
  return await this.authenticationService.logoutAdminUser(res)
}
```

- `@core.TypedRoute.Post('/admin-logout')`:
  - Defines POST `/authentication/admin-logout`.
- `@swagger.logoutAdminUser()`:
  - Adds Swagger metadata for logout (no body, success response).
- `@UseGuards(Jwt2faAuthGuard)`:
  - Protects the route with the `jwt-2fa` strategy.
  - Only users who either:
    - have 2FA disabled, or
    - have a JWT with `is2faAuthenticated = true`
    can call this endpoint.
- `@responseMessage(HTTP_RESPONSE_MESSAGE.LOGOUT)`:
  - Sets a standardized logout message.
- `@HttpCode(HttpStatus.OK)`:
  - Indicates a successful logout returns HTTP 200.
- `async logoutAdminUser (@Res({ passthrough: true }) res: Response)`:
  - This handler just needs the response object to clear cookies.
- `return await this.authenticationService.logoutAdminUser(res)`:
  - Calls the service to clear the `auth` cookie and return an empty object.

#### 2FA – send setup code

```40:47:src/authentication/authentication.controller.ts
// Endpoint to send 2FA setup verification code via email and generate 2FA QR code
@core.TypedRoute.Post('2fa/setup/send-code')
@swagger.send2faSetupEmail()
@UseGuards(JwtAuthGuard)
@responseMessage(HTTP_RESPONSE_MESSAGE.SEND_2FA_SETUP_EMAIL)
async send2faSetupCode (@GET_USER() adminUser) {
  return await this.authenticationService.send2faSetupCode(adminUser)
}
```

- Comment: explains this endpoint starts the 2FA setup by sending a code via e‑mail.
- `@core.TypedRoute.Post('2fa/setup/send-code')`:
  - Exposes POST `/authentication/2fa/setup/send-code`.
- `@swagger.send2faSetupEmail()`:
  - Adds Swagger decorators: cookie auth, operation summary, OK response.
- `@UseGuards(JwtAuthGuard)`:
  - Only allows requests with a valid JWT (`jwt` strategy).
- `@responseMessage(HTTP_RESPONSE_MESSAGE.SEND_2FA_SETUP_EMAIL)`:
  - Attaches a standard message indicating a 2FA setup e‑mail is sent.
- `async send2faSetupCode (@GET_USER() adminUser)`:
  - Uses a custom `@GET_USER()` decorator to access `req.user` (the current `AdminUsers` entity) populated by the JWT strategy.
- `return await this.authenticationService.send2faSetupCode(adminUser)`:
  - Service:
    - re-validates the user in DB
    - generates a 6‑digit code
    - stores it on the user
    - sends an e‑mail with that code.

#### 2FA – generate secret & QR code

```49:56:src/authentication/authentication.controller.ts
// Endpoint to generate 2FA secret
@core.TypedRoute.Post('2fa/generate/:code')
@swagger.generate2fa()
@UseGuards(JwtAuthGuard)
@responseMessage(HTTP_RESPONSE_MESSAGE.GENERATE_2FA_SECRET)
async generate2fa (@GET_USER() adminUser, @core.TypedParam('code') code: number) {
  return await this.authenticationService.generateTwoFactorAuthenticationSecret(adminUser, code)
}
```

- Comment: documents that this endpoint generates the 2FA secret.
- `@core.TypedRoute.Post('2fa/generate/:code')`:
  - Sets up POST `/authentication/2fa/generate/:code` where `:code` is a path parameter.
- `@swagger.generate2fa()`:
  - Swagger operation:
    - requires cookie auth
    - documents the `code` path parameter
    - defines the OK response.
- `@UseGuards(JwtAuthGuard)`:
  - Requires a valid non-2FA JWT session.
- `@responseMessage(HTTP_RESPONSE_MESSAGE.GENERATE_2FA_SECRET)`:
  - Standard message key for this step of 2FA.
- `async generate2fa (@GET_USER() adminUser, @core.TypedParam('code') code: number)`:
  - `@GET_USER()` injects the currently logged-in admin.
  - `@core.TypedParam('code') code: number` binds the `code` URL segment as a number.
- `return await this.authenticationService.generateTwoFactorAuthenticationSecret(adminUser, code)`:
  - Service verifies the email verification code, generates a TOTP secret, saves it, and returns a QR code data URL to the client.

#### 2FA – authenticate

```58:72:src/authentication/authentication.controller.ts
// Endpoint to authenticate 2FA
@core.TypedRoute.Post('2fa/authenticate')
@swagger.authenticate2fa()
@responseMessage(HTTP_RESPONSE_MESSAGE.AUTHENTICATE_2FA)
@HttpCode(HttpStatus.OK)
@UseGuards(JwtAuthGuard)
// eslint-disable-next-line
async authenticate2fa(@GET_USER() adminUser, @core.TypedBody() authData: { verification_code: string }, @Res({ passthrough: true }) res: Response) {
  //eslint-disable-line
  const isCodeValid = this.authenticationService.isTwoFactorAuthenticationCodeValid(authData.verification_code, adminUser)
  if (!isCodeValid) {
    throw new UnauthorizedException('Wrong authentication code')
  }
  return this.authenticationService.loginAdminUserWith2fa(adminUser, res)
}
```

- `@core.TypedRoute.Post('2fa/authenticate')`:
  - Exposes POST `/authentication/2fa/authenticate`.
- `@swagger.authenticate2fa()`:
  - Swagger:
    - requires cookie auth
    - documents request body: `{ verification_code: string }`.
- `@responseMessage(HTTP_RESPONSE_MESSAGE.AUTHENTICATE_2FA)`:
  - Attaches a standard message for 2FA authentication.
- `@HttpCode(HttpStatus.OK)`:
  - Returns 200 on success.
- `@UseGuards(JwtAuthGuard)`:
  - Only users with a valid base JWT can attempt to complete 2FA.
- Method signature:
  - `@GET_USER() adminUser`: currently authenticated admin user.
  - `@core.TypedBody() authData: { verification_code: string }`:
    - Binds and validates body with a `verification_code` field.
  - `@Res({ passthrough: true }) res: Response`:
    - Response object for setting a new cookie with 2FA-complete JWT.
- `const isCodeValid = this.authenticationService.isTwoFactorAuthenticationCodeValid(authData.verification_code, adminUser)`:
  - Delegates verification of the TOTP code to the service.
- Condition:
  - `if (!isCodeValid) { throw new UnauthorizedException('Wrong authentication code') }`:
    - If verification fails:
      - It throws HTTP 401 with a clear error message.
- `return this.authenticationService.loginAdminUserWith2fa(adminUser, res)`:
  - If the code is valid:
    - Marks 2FA as enabled in DB.
    - Issues a new JWT with `is2faAuthenticated = true` and sets the cookie.

#### Forgot password

```74:81:src/authentication/authentication.controller.ts
// Endpoint to handle forgot password
@core.TypedRoute.Post('forgot-password')
@swagger.forgotPassword()
@responseMessage(HTTP_RESPONSE_MESSAGE.FORGOT_PASSWORD)
@HttpCode(HttpStatus.OK)
async forgotPassword (@core.TypedBody() forgotPasswordData: { email: string }) {
  return this.authenticationService.forgotPassword(forgotPasswordData.email)
}
```

- `@core.TypedRoute.Post('forgot-password')`:
  - Exposes POST `/authentication/forgot-password`.
- `@swagger.forgotPassword()`:
  - Adds Swagger docs specifying that `{ email: string }` is required.
- `@responseMessage(HTTP_RESPONSE_MESSAGE.FORGOT_PASSWORD)`:
  - Sets a standard response message for this flow.
- `@HttpCode(HttpStatus.OK)`:
  - Returns 200 if the request is accepted and e‑mail is sent.
- `async forgotPassword (@core.TypedBody() forgotPasswordData: { email: string })`:
  - Binds the incoming JSON to a typed object with an `email` field.
- `return this.authenticationService.forgotPassword(forgotPasswordData.email)`:
  - Delegates:
    - user lookup,
    - reset token creation,
    - reset e‑mail sending
    to the service.

#### Reset password

```83:90:src/authentication/authentication.controller.ts
// Endpoint to handle reset password
@core.TypedRoute.Post('reset-password')
@swagger.resetPassword()
@responseMessage(HTTP_RESPONSE_MESSAGE.RESET_PASSWORD)
@HttpCode(HttpStatus.OK)
async resetPassword (@core.TypedBody() resetPasswordData: dto.ResetPasswordDto) {
  return this.authenticationService.resetPassword(resetPasswordData.uuid, resetPasswordData.new_password)
}
```

- `@core.TypedRoute.Post('reset-password')`:
  - Exposes POST `/authentication/reset-password`.
- `@swagger.resetPassword()`:
  - Configures Swagger to expect a `ResetPasswordDto` body and to describe the success response.
- `@responseMessage(HTTP_RESPONSE_MESSAGE.RESET_PASSWORD)`:
  - Standard message for successful password reset.
- `@HttpCode(HttpStatus.OK)`:
  - Returns 200 on success.
- `async resetPassword (@core.TypedBody() resetPasswordData: dto.ResetPasswordDto)`:
  - Binds body and validates:
    - `uuid` (reset token)
    - `new_password` (with password rules).
- `return this.authenticationService.resetPassword(resetPasswordData.uuid, resetPasswordData.new_password)`:
  - Delegates token validation, expiry check, password update, and token invalidation to `AuthenticationService.resetPassword`.

---

### AuthenticationService

**File**: `src/authentication/authentication.service.ts`

#### Imports and constructor

```1:27:src/authentication/authentication.service.ts
import { BadRequestException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { ConfigService } from '@nestjs/config'
import { Response } from 'express'
import { v4 as uuidv4 } from 'uuid'
import { authenticator } from 'otplib'
import { toDataURL } from 'qrcode'

import { AdminUsers } from '@entities/administration/admin-users/admin-users.entity'
import { AdminUsersRepository } from '../admin-users/admin-users.repository'
import { ResetPasswordRepository } from './reset-password.repository'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import * as entity from '@entities/administration/authentication'
import { SendEmailUtility } from '../utils/functions/send-email.helper'
import { adminUserStatus } from '../admin-users/enums/admin-users.enums'
import * as dto from './dto'

@Injectable()
export class AuthenticationService {
  // eslint-disable-next-line
  constructor(
    private readonly resetPasswordRepository: ResetPasswordRepository,
    private readonly adminUserRepository: AdminUsersRepository,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService,
    private readonly sendEmailUtility: SendEmailUtility
  ) {
    // this.generateFakePasswordHashAndSalt();
  }
```

- `BadRequestException`, `NotFoundException`, `UnauthorizedException`:
  - Standard NestJS HTTP error classes used to signal 400, 404, and 401 errors respectively.
- `Injectable`:
  - Marks the class as a provider that can be injected by Nest’s DI container.
- `JwtService`:
  - Utility to sign and verify JWTs.
- `ConfigService`:
  - Reads configuration values (`jwt.secret`, `jwt.expireIn`, `jwt.domain`, `frontend.url`, `twoFA.appName`).
- `Response` from `express`:
  - Used to set or clear cookies on the HTTP response.
- `uuidv4`:
  - Generates a unique token for password reset links.
- `authenticator` from `otplib`:
  - Creates and verifies time-based OTP codes for 2FA.
- `toDataURL` from `qrcode`:
  - Converts the `otpauth://` URL to an embeddable QR code image (data URL).
- `AdminUsers` entity:
  - Strongly typed representation of the admin user row in the DB.
- `AdminUsersRepository`:
  - Custom repository with helper methods like `findAdminUser`, `updatePassword`, etc.
- `ResetPasswordRepository`:
  - Repository for `ResetPasswords` entity, encapsulating `addOrUpdateResetPassword` and `expireResetPassword`.
- `findRecordOrThrowError`:
  - Utility function that looks up an entity and throws if not found or if conditions don’t match.
- `* as entity`:
  - Imports all exports from the authentication entities index, e.g. `ResetPasswords`.
- `SendEmailUtility`:
  - Helper service to send e‑mails (reset link, 2FA codes).
- `adminUserStatus`:
  - Enum for admin user status (e.g., Active, Inactive).
- `* as dto`:
  - Imports DTO contracts (`LoginDto`, `ResetPasswordDto`, `JwtPayload`) as a namespace.
- `@Injectable()`:
  - Makes `AuthenticationService` available as a NestJS provider.
- Constructor parameters:
  - `resetPasswordRepository`, `adminUserRepository`, `jwtService`, `configService`, `sendEmailUtility`:
    - Each is stored as a private, readonly field for use in the methods.
  - The commented `generateFakePasswordHashAndSalt` call shows a helper they used for debugging but is disabled now.

#### Login with email/password

```48:78:src/authentication/authentication.service.ts
async loginAdminUser (loginData: dto.LoginDto, res: Response) {
  // Destructure email and password from the login data
  const { email, password } = loginData

  // Find the admin user by email from the repository
  const adminUser = await this.adminUserRepository.findAdminUser(email)

  // If the user is not found or the password validation fails, throw an UnauthorizedException
  if (!adminUser || !(await adminUser.validatePassword(password))) {
    throw new UnauthorizedException('Invalid User!')
  }

  // Generate a JWT token for the authenticated user
  const { accessToken } = this.generateJwtToken(adminUser, res)

  // Log the generated access token (for debugging purposes)
  console.log('accessToken--- ', accessToken)

  // Return the user's email
  return {
    email: adminUser.email
  }
}
```

- `async loginAdminUser (loginData: dto.LoginDto, res: Response)`:
  - Public method called from the controller, handling login logic.
  - `loginData` must match `LoginDto` (email + password).
  - `res` is the Express response used to set a cookie.
- `const { email, password } = loginData`:
  - Extracts email and password for convenience.
- `const adminUser = await this.adminUserRepository.findAdminUser(email)`:
  - Queries the DB for an admin user with that email.
  - Returns either an `AdminUsers` instance or `undefined`.
- Condition:
  - `if (!adminUser || !(await adminUser.validatePassword(password)))`:
    - First part `!adminUser`:
      - If no user is found, the condition is true.
    - Second part `!(await adminUser.validatePassword(password))`:
      - Calls entity method `validatePassword` (bcrypt compare).
      - If it returns `false`, the whole expression becomes true.
    - If either part is true:
      - `throw new UnauthorizedException('Invalid User!')`:
        - Sends HTTP 401 with a generic error for wrong credentials.
- `const { accessToken } = this.generateJwtToken(adminUser, res)`:
  - Calls the internal helper `generateJwtToken`:
    - builds JWT payload
    - signs the token
    - sets `auth` cookie.
  - Destructures `accessToken` (used only for logging).
- `console.log('accessToken--- ', accessToken)`:
  - Logs the token to stdout for debugging. (In production, you’d normally disable or redact this.)
- `return { email: adminUser.email }`:
  - Returns minimal user data; the client does not see the token directly, but is authenticated via cookie.

#### Login after 2FA

```80:101:src/authentication/authentication.service.ts
async loginAdminUserWith2fa (adminUser: AdminUsers, res: Response) {
  // Set the two-factor authentication flag to true for the given admin user
  await this.adminUserRepository.setTwoFactorAuthenticationFlag(true, adminUser.id)

  // Generate a JWT token for the authenticated user with 2FA enabled
  const { accessToken } = this.generateJwtToken(adminUser, res, true)

  // Log the generated access token (for debugging purposes)
  console.log('accessToken--- ', accessToken)

  // Return the user's email
  return {
    email: adminUser.email
  }
}
```

- `async loginAdminUserWith2fa (adminUser: AdminUsers, res: Response)`:
  - Called after 2FA code is validated.
- `await this.adminUserRepository.setTwoFactorAuthenticationFlag(true, adminUser.id)`:
  - Updates the DB to mark that 2FA is enabled for this user (`is_2fa_enabled = true`).
- `const { accessToken } = this.generateJwtToken(adminUser, res, true)`:
  - Generates and sets a JWT cookie, with `is2faAuthenticated` explicitly set to `true`.
- `console.log('accessToken--- ', accessToken)`:
  - Logs the new token (again, debug-only in practice).
- `return { email: adminUser.email }`:
  - Returns simple user info; 2FA status is encoded in the JWT payload.

#### JWT token generation

```103:157:src/authentication/authentication.service.ts
private generateJwtToken (user: AdminUsers, res: Response, is2faAuthenticated = false): { accessToken: string } {
  // Create the payload for the JWT token
  const payload: dto.JwtPayload = {
    adminUserId: user.id,
    email: user.email,
    firstName: user.first_name,
    lastName: user.last_name,
    date: Date.now().toString(),
    is2faEnabled: user.is_2fa_enabled,
    is2faAuthenticated
  }

  // Sign the JWT token with the payload, secret, and expiration time
  const accessToken = this.jwtService.sign(payload, {
    secret: this.configService.get('jwt.secret'),
    expiresIn: Number(this.configService.get('jwt.expireIn'))
  })

  // Set the JWT token as an httpOnly, signed cookie
  res.cookie(
    'auth',
    { accessToken },
    {
      signed: true, // Ensure cookie integrity
      httpOnly: true, // Prevent client-side access (XSS protection)
      maxAge: Number(this.configService.get('jwt.expireIn')) * 1000, // Set expiration
      secure: true, // Required for HTTPS
      // eslint-disable-next-line
      domain: this.configService.get('jwt.domain'), // Share across subdomains
      sameSite: 'none', // Allow cross-origin cookies
      path: '/' // Available for all routes
    }
  )

  // Return the generated JWT access token
  return { accessToken }
}
```

- `private generateJwtToken (...)`:
  - Internal helper, not exposed to other classes.
  - Takes:
    - `user`: the admin user.
    - `res`: response for setting cookies.
    - `is2faAuthenticated`: whether the user has passed 2FA for this session.
- `const payload: dto.JwtPayload = { ... }`:
  - Builds a JSON payload matching `JwtPayload` interface:
    - `adminUserId`: primary key of the admin user.
    - `email`: admin email.
    - `firstName`, `lastName`: from DB columns.
    - `date`: current time in milliseconds as string, useful for tracking token issuance time.
    - `is2faEnabled`: DB flag for whether user enabled 2FA.
    - `is2faAuthenticated`: whether this token represents a 2FA-complete session.
- `const accessToken = this.jwtService.sign(payload, { secret, expiresIn })`:
  - Uses `JwtService.sign` to:
    - encode and sign payload with the secret.
    - enforce expiration using `jwt.expireIn` from config.
- `res.cookie('auth', { accessToken }, { ...options })`:
  - Stores a cookie named `auth` whose value is an object `{ accessToken }`.
  - Cookie options:
    - `signed: true`: ensures the cookie value cannot be tampered with undetected.
    - `httpOnly: true`: prevents client-side JavaScript from reading the cookie (XSS mitigation).
    - `maxAge`: lifetime in ms; same as JWT expiration.
    - `secure: true`: cookie only sent over HTTPS (production best practice).
    - `domain`: read from `jwt.domain`, so the cookie can be shared across subdomains if needed.
    - `sameSite: 'none'`: required for third-party/cross-site cookies, e.g., SPA on another domain.
    - `path: '/'`: cookie is available to all routes.
- `return { accessToken }`:
  - Returns the signed token string for logging or potential debugging.

#### Send 2FA setup code

```164:179:src/authentication/authentication.service.ts
async send2faSetupCode (adminUser: AdminUsers): Promise<{}> {
  // Verify user
  const dbAdminUser = await findRecordOrThrowError<AdminUsers>(this.adminUserRepository.manager, AdminUsers, 'email', adminUser.email, { status: adminUserStatus.Active })

  // Generate a random 6-digit verification code for 2FA setup
  const verificationCode = Math.floor(Math.pow(10, 5) + Math.random() * 9 * Math.pow(10, 5))

  // Save the verification code and its expiration to the admin user entity
  dbAdminUser.email_2fa_setup_code = verificationCode
  await this.adminUserRepository.save(dbAdminUser)

  // Send the reset password email to the user
  await this.sendEmailUtility.sendCodeToSetup2fa(adminUser.email, verificationCode)

  return {}
}
```

- `async send2faSetupCode (adminUser: AdminUsers)`:
  - Called after authentication, using the `AdminUsers` instance from the JWT guard.
- `const dbAdminUser = await findRecordOrThrowError<AdminUsers>(...)`:
  - Looks up the admin user in the database by email:
    - Ensures the user exists.
    - Ensures `status: adminUserStatus.Active`.
  - If not found or not active:
    - `findRecordOrThrowError` throws an appropriate exception.
- `const verificationCode = Math.floor(Math.pow(10, 5) + Math.random() * 9 * Math.pow(10, 5))`:
  - Generates a random integer between 100000 and 999999:
    - `Math.pow(10, 5)` is 100000.
    - `Math.random() * 9 * Math.pow(10, 5)` yields [0, 899999).
    - Sum falls in [100000, 999999).
- `dbAdminUser.email_2fa_setup_code = verificationCode`:
  - Stores the code on the user entity for later comparison.
- `await this.adminUserRepository.save(dbAdminUser)`:
  - Persists the updated user (with the new 2FA code) to the DB.
- `await this.sendEmailUtility.sendCodeToSetup2fa(adminUser.email, verificationCode)`:
  - Sends an e‑mail containing this code to the admin email address.
- `return {}`:
  - Returns an empty object; success is implied by HTTP 200 and no thrown exception.

#### Generate 2FA secret & QR

```188:205:src/authentication/authentication.service.ts
async generateTwoFactorAuthenticationSecret (adminUser: AdminUsers, code: number) {
  // Verify the code
  const dbAdminUser = await findRecordOrThrowError<AdminUsers>(this.adminUserRepository.manager, AdminUsers, 'email', adminUser.email, { status: adminUserStatus.Active })
  if (!dbAdminUser.email_2fa_setup_code || dbAdminUser.email_2fa_setup_code !== code) {
    throw new UnauthorizedException('Invalid verification code to setting up 2FA')
  }

  // Generate a new secret for two-factor authentication
  const secret = authenticator.generateSecret()

  // Create an OTP Auth URL using the user's email, a label ('Ferrytickets Admin'), and the generated secret
  const otpAuthUrl = authenticator.keyuri(adminUser.email, this.configService.get('twoFA.appName') ?? 'Ferrytickets Admin (N/A)', secret)

  // Store the generated secret in the database for the given admin user
  await this.adminUserRepository.setTwoFactorAuthenticationSecret(secret, adminUser.id)

  // Return a data URL for the QR code generated from the OTP Auth URL
  return await toDataURL(otpAuthUrl)
}
```

- `async generateTwoFactorAuthenticationSecret (adminUser, code)`:
  - Called from the controller with the current user and the e‑mailed code.
- `const dbAdminUser = await findRecordOrThrowError(...)`:
  - Fetches the latest user record from DB, enforcing `status: Active`.
- Condition:
  - `if (!dbAdminUser.email_2fa_setup_code || dbAdminUser.email_2fa_setup_code !== code)`:
    - First part: if no code was stored (`null` / `undefined` / `0`).
    - Second part: codes don’t match.
    - If either is true:
      - `throw new UnauthorizedException('Invalid verification code to setting up 2FA')`:
        - Returns 401; prevents generating a secret for someone without a valid verification email.
- `const secret = authenticator.generateSecret()`:
  - Creates a random base32 secret string for TOTP.
- `const otpAuthUrl = authenticator.keyuri(...)`:
  - Builds an `otpauth://` URL containing:
    - label: user email,
    - issuer: `twoFA.appName` config value or fallback,
    - secret: generated above.
  - This URL is what authenticator apps understand.
- `await this.adminUserRepository.setTwoFactorAuthenticationSecret(secret, adminUser.id)`:
  - Persists the secret in the `secret_2fa` column for this user.
- `return await toDataURL(otpAuthUrl)`:
  - Converts the URL into a QR code as a base64 data URL to be rendered by the frontend.

#### Validate 2FA code

```214:220:src/authentication/authentication.service.ts
isTwoFactorAuthenticationCodeValid (twoFactorAuthenticationCode: string, user: AdminUsers) {
  // Verify the provided 2FA code using the user's stored secret
  return authenticator.verify({
    token: twoFactorAuthenticationCode,
    secret: user?.secret_2fa ?? ''
  })
}
```

- `isTwoFactorAuthenticationCodeValid (...)`:
  - Utility method returning a boolean.
- `authenticator.verify({ token, secret })`:
  - Uses TOTP to verify whether the provided `token` is valid for the given `secret` in the current time window.
- `user?.secret_2fa ?? ''`:
  - Safely accesses `user.secret_2fa`.
  - If `user` or `secret_2fa` is `undefined`, uses empty string, making verification fail.

#### Forgot password

```228:255:src/authentication/authentication.service.ts
async forgotPassword (email: string): Promise<void> {
  // Find the admin user by email
  const adminUser = await this.adminUserRepository.findOne({ where: { email, status: adminUserStatus.Active } })

  // If no user is found, throw a NotFoundException
  if (!adminUser) {
    throw new NotFoundException('No user found with the provided email address.')
  }

  // Generate a reset password token (UUID)
  const uuid = uuidv4()

  // Save the reset password token to the database
  await this.resetPasswordRepository.addOrUpdateResetPassword(adminUser.id, {
    admin_user_id: adminUser.id,
    uuid,
    is_expired: false
  })

  // Create a reset password URL using the generated token
  const resetPasswordUrl = `${this.configService.get('frontend.url')}/reset-password?uuid=${uuid}`

  // Send the reset password email to the user
  await this.sendEmailUtility.sendResetPasswordLink(adminUser.email, resetPasswordUrl)

  // Log the reset password URL (for debugging purposes)
  console.log('Reset Password URL--- ', resetPasswordUrl)
}
```

- `async forgotPassword (email: string)`:
  - Invoked by the controller with the requested email address.
- `const adminUser = await this.adminUserRepository.findOne({ where: { email, status: adminUserStatus.Active } })`:
  - Checks for an active admin with that email.
- Condition:
  - `if (!adminUser) { throw new NotFoundException('No user found with the provided email address.') }`:
    - If user doesn’t exist or is inactive:
      - Throws HTTP 404 with a clear error message.
- `const uuid = uuidv4()`:
  - Generates a new unique token to include in the reset link.
- `await this.resetPasswordRepository.addOrUpdateResetPassword(...)`:
  - Either creates or updates a `ResetPasswords` record:
    - `admin_user_id`: links to this user’s ID.
    - `uuid`: token used in the reset link.
    - `is_expired: false`: token is currently valid.
- `const resetPasswordUrl = \`${this.configService.get('frontend.url')}/reset-password?uuid=${uuid}\``:
  - Constructs a URL pointing to the frontend reset page with the UUID as query param.
- `await this.sendEmailUtility.sendResetPasswordLink(adminUser.email, resetPasswordUrl)`:
  - Sends an email containing that URL to the user.
- `console.log('Reset Password URL--- ', resetPasswordUrl)`:
  - Helpful debug log to see what URL was generated.

#### Reset password using token

```265:289:src/authentication/authentication.service.ts
async resetPassword (uuid: string, newPassword: string): Promise<void> {
  // Find the reset password record by UUID
  const resetPasswordRecord = await findRecordOrThrowError(
    this.resetPasswordRepository.manager,
    entity.ResetPasswords,
    'uuid',
    uuid,
    { is_expired: false },
    'Invalid or expired reset password token.'
  )

  // Check if the reset password token is within 24 hours from the updated_at time
  const now = new Date()
  const tokenAge = now.getTime() - resetPasswordRecord.updated_at.getTime()
  const oneDayInMilliseconds = 24 * 60 * 60 * 1000

  if (tokenAge > oneDayInMilliseconds) {
    // If the token is expired, update the reset password record to mark it as expired
    throw new BadRequestException('The reset password token has expired.')
  }

  // Update the password in the admin user table
  await this.adminUserRepository.updatePassword(newPassword, resetPasswordRecord.admin_user_id)
  await this.resetPasswordRepository.expireResetPassword(resetPasswordRecord)
}
```

- `async resetPassword (uuid, newPassword)`:
  - Called with the reset token and the desired new password.
- `const resetPasswordRecord = await findRecordOrThrowError(...)`:
  - Looks up a `ResetPasswords` entity where:
    - `uuid` matches,
    - `is_expired` is `false`.
  - If no such record exists:
    - Throws with message `'Invalid or expired reset password token.'`.
- `const now = new Date()`:
  - Current time snapshot.
- `const tokenAge = now.getTime() - resetPasswordRecord.updated_at.getTime()`:
  - Milliseconds that passed since the record was last updated (typically when the token was created).
- `const oneDayInMilliseconds = 24 * 60 * 60 * 1000`:
  - 24 hours in ms.
- Condition:
  - `if (tokenAge > oneDayInMilliseconds) { throw new BadRequestException('The reset password token has expired.') }`:
    - If more than 24 hours passed since `updated_at`:
      - Throws HTTP 400 indicating token expiration.
- `await this.adminUserRepository.updatePassword(newPassword, resetPasswordRecord.admin_user_id)`:
  - Delegates to repository to:
    - hash the new password with the correct salt, and
    - store it for the user with `admin_user_id`.
- `await this.resetPasswordRepository.expireResetPassword(resetPasswordRecord)`:
  - Marks `is_expired = true` for this reset record and saves it, so it can’t be used again.

#### Logout and cookie clearing

```297:308:src/authentication/authentication.service.ts
async logoutAdminUser (res: Response) {
  res.clearCookie('auth', {
    httpOnly: true,
    secure: true,
    signed: true,
    // eslint-disable-next-line
    domain: this.configService.get('jwt.domain'),
    sameSite: 'none',
    path: '/'
  })
  // No actual token revocation here, just removes it from frontend
  return {}
}
```

- `async logoutAdminUser (res: Response)`:
  - Called from the controller when a user logs out.
- `res.clearCookie('auth', { ... })`:
  - Instructs the browser to delete the `auth` cookie that carries the JWT.
  - Uses same key options as when the cookie was created:
    - `httpOnly`, `secure`, `signed`, `domain`, `sameSite`, `path`.
- Comment clarifies behavior:
  - There is no server-side blacklist; the token becomes unusable because it is no longer present on the client.
- `return {}`:
  - Empty success payload; HTTP 200 indicates logout succeeded.

---

### DTOs

#### LoginDto

**File**: `src/authentication/dto/login.dto.ts`

```1:19:src/authentication/dto/login.dto.ts
import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { PasswordType } from '../../utils/types/password.type'

export class LoginDto {
  @ApiProperty({
    example: 'test@test.com',
    required: true,
    description: 'Email Id'
  })
    email: string & tags.Format<'email'> & tags.MaxLength<255>

  @ApiProperty({
    example: 'Admin@123',
    required: true,
    description: 'Password - Minimum length should be 8, Maximum length should be 20, Should contain at least 1 uppercase, 1 lowercase, 1 numeric and 1 special character.'
  })
    password: string & PasswordType
}
```

- Imports:
  - `ApiProperty`: Swagger decorator to document DTO fields in OpenAPI.
  - `tags` from `typia`: used to add compile-time validation tags (email format, max length).
  - `PasswordType`: a custom type alias encoding password complexity rules (length, character classes).
- `export class LoginDto { ... }`:
  - Declares a DTO used in the login endpoint for validating request bodies.
- First field (`email`):
  - `@ApiProperty({ example, required, description })`:
    - Documents the field in Swagger with an example, required flag, and human-readable description.
  - `email: string & tags.Format<'email'> & tags.MaxLength<255>`:
    - Declares `email` as:
      - a string,
      - constrained to have e‑mail format (`Format<'email'>`),
      - max length of 255 characters (`MaxLength<255>`).
- Second field (`password`):
  - `@ApiProperty({ ... })`:
    - Documents password expectations and shows a typical example.
  - `password: string & PasswordType`:
    - Constrains password to follow rules in `PasswordType` (8–20 chars, requires uppercase, lowercase, digit, special char).

#### ResetPasswordDto

**File**: `src/authentication/dto/reset-password.dto.ts`

```1:19:src/authentication/dto/reset-password.dto.ts
import { ApiProperty } from '@nestjs/swagger'
import { tags } from 'typia'
import { PasswordType } from '../../utils/types/password.type'

export class ResetPasswordDto {
  @ApiProperty({
    example: '3325f6cf-93be-4124-8dc2-abb1af41f938', //eslint-disable-line
    required: true,
    description: 'UUID'
  })
    uuid: string & tags.Format<'uuid'>

  @ApiProperty({
    example: 'Admin@123',
    required: true,
    description: 'Password - Minimum length should be 8, Maximum length should be 20, Should contain at least 1 uppercase, 1 lowercase, 1 numeric and 1 special character.'
  })
    new_password: string & PasswordType
}
```

- Imports are the same as `LoginDto`, for Swagger docs and Typia tags.
- `export class ResetPasswordDto`:
  - DTO used in `reset-password` endpoint.
- Field `uuid`:
  - `@ApiProperty`:
    - Example shows a typical UUID string.
  - `uuid: string & tags.Format<'uuid'>`:
    - Typed as a string conforming to UUID format.
- Field `new_password`:
  - `@ApiProperty` describes the same password rules as for login.
  - `new_password: string & PasswordType` enforces the same complexity/length rules via `PasswordType`.

#### JwtPayload

**File**: `src/authentication/dto/jwt-payload.interface.ts`

```1:9:src/authentication/dto/jwt-payload.interface.ts
export interface JwtPayload {
  adminUserId: number
  email: string
  firstName?: string
  lastName?: string
  date: string
  is2faEnabled?: boolean
  is2faAuthenticated?: boolean
}
```

- `export interface JwtPayload { ... }`:
  - Shape of the object encoded inside every JWT token.
- `adminUserId: number`:
  - Database ID of the admin user.
- `email: string`:
  - E‑mail address; used for both display and DB lookups.
- `firstName?`, `lastName?`:
  - Optional personal info, may be absent if not set.
- `date: string`:
  - Stringified timestamp when the token was issued (used for debugging, potential auditing).
- `is2faEnabled?`:
  - Indicates whether the user has 2FA turned on.
- `is2faAuthenticated?`:
  - Indicates whether this particular token was issued after successful 2FA verification.

---

### JWT Strategies and Guards

#### JwtStrategy (basic JWT)

**File**: `src/authentication/jwt/jwt.strategy.ts`

```1:56:src/authentication/jwt/jwt.strategy.ts
import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { AdminUsersRepository } from '../../admin-users/admin-users.repository'
import { JwtPayload } from '../dto/jwt-payload.interface'
import { Request } from 'express'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor (
    private readonly userRepository: AdminUsersRepository,
    configService: ConfigService
  ) {
    super({
      // Pass the request object to the callback function - By setting passReqToCallback: true, you instruct Passport to include the Express Request object (req) as the first parameter in the validate function of your strategy. This allows you to access properties and methods of the incoming HTTP request within your strategy's validation logic.
      passReqToCallback: true,

      // Ignore token expiration (handled by application logic)
      // ignoreExpiration: true,

      // Extract JWT token from request using custom extractor
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          // Extract token from signed cookie named 'auth'
          const auth = request?.signedCookies.auth
          if (!auth) {
            return null // Return null if 'auth' cookie is not present
          }
          return auth.accessToken // Return the accessToken from the 'auth' cookie
        }
      ]),

      // Secret key used to sign and verify JWT tokens
      secretOrKey: configService.get('jwt.secret')
    })
  }

  /**
   * Validates the JWT payload and returns the user if found in the database.
   * @param payload The decoded JWT payload containing user information.
   * @returns The authenticated user object if found, or null if not found.
   */
  async validate (req: Request, payload: JwtPayload) {
    // Find the user in the database based on email and adminUserId from payload
    const user = await this.userRepository.findAdminUser(payload.email, payload.adminUserId)

    // If user is found, return the user object (considered authenticated)
    if (user) {
      return user
    }

    // Return null if user is not found (authentication fails)
    return null
  }
}
```

- Imports:
  - `Strategy`, `ExtractJwt`: from `passport-jwt` for JWT strategy and extracting token.
  - `PassportStrategy`: nest wrapper for Passport strategies.
  - `AdminUsersRepository`: used to load the user entity.
  - `JwtPayload`: type for the token payload.
  - `Request`: Express request type to read cookies.
- `@Injectable()`:
  - Marks the strategy as a Nest provider.
- `export class JwtStrategy extends PassportStrategy(Strategy)`:
  - Defines a Passport strategy for JWT under the default name `'jwt'`.
- Constructor:
  - Injects `AdminUsersRepository` and `ConfigService`.
  - Calls `super({...})` to configure the underlying `Strategy`:
    - `passReqToCallback: true`:
      - Tells Passport to include `req` as the first argument in `validate`.
    - `jwtFromRequest: ExtractJwt.fromExtractors([...])`:
      - Custom extractor:
        - Checks `request?.signedCookies.auth`.
        - If missing, returns `null` (no token).
        - If present, returns `auth.accessToken`.
    - `secretOrKey: configService.get('jwt.secret')`:
      - Uses configured secret to verify token signatures.
- `async validate (req: Request, payload: JwtPayload)`:
  - Called **after** the JWT is successfully verified.
  - `const user = await this.userRepository.findAdminUser(payload.email, payload.adminUserId)`:
    - Ensures the user still exists and is active.
  - `if (user) { return user }`:
    - If found, this user object becomes `req.user` in guarded controllers.
  - `return null`:
    - Returning `null` signals authentication failure; guard will respond with 401.

#### Jwt2faStrategy (JWT with 2FA enforcement)

**File**: `src/authentication/jwt-2fa/jwt-2fa.strategy.ts`

```1:61:src/authentication/jwt-2fa/jwt-2fa.strategy.ts
import { ExtractJwt, Strategy } from 'passport-jwt'
import { PassportStrategy } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'
import { AdminUsersRepository } from '../../admin-users/admin-users.repository'
import { ConfigService } from '@nestjs/config'
import { Request } from 'express'
import { JwtPayload } from '../dto/jwt-payload.interface'

@Injectable()
export class Jwt2faStrategy extends PassportStrategy(Strategy, 'jwt-2fa') {
  constructor (
    private readonly userRepository: AdminUsersRepository,
    configService: ConfigService
  ) {
    super({
      // Pass the request object to the callback function - By setting passReqToCallback: true, you instruct Passport to include the Express Request object (req) as the first parameter in the validate function of your strategy. This allows you to access properties and methods of the incoming HTTP request within your strategy's validation logic.
      passReqToCallback: true,

      // Ignore token expiration (handled by application logic)
      // ignoreExpiration: true,

      // Extract JWT token from request using custom extractor
      jwtFromRequest: ExtractJwt.fromExtractors([
        (request: Request) => {
          // Extract token from signed cookie named 'auth'
          const auth = request?.signedCookies.auth
          if (!auth) {
            return null // Return null if 'auth' cookie is not present
          }
          return auth.accessToken // Return the accessToken from the 'auth' cookie
        }
      ]),

      // Secret key used to sign and verify JWT tokens
      secretOrKey: configService.get('jwt.secret')
    })
  }

  /**
   * Validates the JWT payload and returns the user if found in the database.
   * @param payload The decoded JWT payload containing user information.
   * @returns The authenticated user object if found, or null if not found.
   */
  async validate (req: Request, payload: JwtPayload) {
    // Find the admin user in the repository based on the email from the JWT payload
    const user = await this.userRepository.findAdminUser(payload.email)

    // Check if the user exists and if two-factor authentication (2FA) is disabled
    if (user && !user.is_2fa_enabled) {
      return user // Return the user if 2FA is disabled
    }

    // Check if the user has successfully authenticated with 2FA
    if (user && payload.is2faAuthenticated) {
      return user // Return the user if 2FA authentication is successful
    }

    // Return null if user is not found (authentication fails)
    return null
  }
}
```

- Structure is very similar to `JwtStrategy`:
  - Same cookie extraction and secret configuration.
  - Registered under the name `'jwt-2fa'`.
- In `validate`:
  - `const user = await this.userRepository.findAdminUser(payload.email)`:
    - Looks up the user only by email, still enforcing `status: Active` internally.
  - Condition 1:
    - `if (user && !user.is_2fa_enabled) { return user }`:
      - If user exists **and** has 2FA **disabled**, they are allowed to proceed.
  - Condition 2:
    - `if (user && payload.is2faAuthenticated) { return user }`:
      - If 2FA **is enabled** but the token indicates `is2faAuthenticated === true`, allow.
  - `return null`:
    - Any other case (no user, 2FA required but token not 2FA‑authenticated) → authentication fails.

#### Guards

**File**: `src/authentication/jwt/jwt-auth.guard.ts`

```1:5:src/authentication/jwt/jwt-auth.guard.ts
import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}
```

- Extends `AuthGuard('jwt')`:
  - Wraps the `JwtStrategy` and exposes it as a Nest guard.
- `@Injectable()`:
  - Allows this guard to be used with `@UseGuards(JwtAuthGuard)`.

**File**: `src/authentication/jwt-2fa/jwt-2fa-auth.guard.ts`

```1:5:src/authentication/jwt-2fa/jwt-2fa-auth.guard.ts
import { Injectable } from '@nestjs/common'
import { AuthGuard } from '@nestjs/passport'

@Injectable()
export class Jwt2faAuthGuard extends AuthGuard('jwt-2fa') {}
```

- Same idea, but wraps `Jwt2faStrategy` (`'jwt-2fa'` key).
- Use `@UseGuards(Jwt2faAuthGuard)` on routes that must honor 2FA rules.

---

### ResetPasswordRepository

**File**: `src/authentication/reset-password.repository.ts`

```1:50:src/authentication/reset-password.repository.ts
import { DataSource, Repository } from 'typeorm'
import { Injectable } from '@nestjs/common'
import * as entity from '@entities/administration/authentication'
import { InjectDataSource } from '@nestjs/typeorm'

@Injectable()
export class ResetPasswordRepository extends Repository<entity.ResetPasswords> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource
  ) {
    super(entity.ResetPasswords, dataSource.createEntityManager())
  }

  /**
   * Adds or updates reset password data for an admin user based on the provided email.
   * @param email The email address of the admin user.
   * @param resetPasswordData The data to be added or updated for the reset password.
   * @returns A promise that resolves to the created or updated ResetPassword entity.
   */
  async addOrUpdateResetPassword (adminUserId: number, resetPasswordData: Partial<entity.ResetPasswords>): Promise<entity.ResetPasswords> {
    // Find existing reset password record for the admin user
    let resetPassword = await this.findOne({ where: { admin_user_id: adminUserId } })

    // If no existing record is found, create a new one
    if (!resetPassword) {
      resetPassword = new entity.ResetPasswords()
      resetPassword.admin_user_id = adminUserId
    }

    // Update the reset password data with the provided data
    Object.assign(resetPassword, resetPasswordData)

    // Save the reset password record to the database
    return await this.save(resetPassword)
  }

  /**
   * Updates the is_expired flag to true for the given reset password record.
   * @param resetPassword The ResetPassword entity to be updated.
   * @returns A promise that resolves to the updated ResetPassword entity.
   */
  async expireResetPassword (resetPassword: entity.ResetPasswords): Promise<entity.ResetPasswords> {
    // Update the is_expired flag to true
    resetPassword.is_expired = true

    // Save the reset password record to the database
    return await this.save(resetPassword)
  }
}
```

- Class extends `Repository<ResetPasswords>`:
  - Provides all TypeORM repository methods for `ResetPasswords` plus custom helpers.
- Constructor:
  - Injects `DataSource` tagged `administration_database`.
  - Calls base `Repository` constructor with:
    - entity class,
    - an entity manager created from the data source.
- `addOrUpdateResetPassword`:
  - Tries to find an existing record with `admin_user_id = adminUserId`.
  - If none:
    - Instantiates `new ResetPasswords()` and sets `admin_user_id`.
  - `Object.assign(resetPassword, resetPasswordData)`:
    - Overwrites or sets other fields like `uuid`, `is_expired`.
  - `return await this.save(resetPassword)`:
    - Persists new or updated reset entry.
- `expireResetPassword`:
  - Sets `is_expired = true` on the passed record.
  - Saves and returns the updated record.

---

### Authentication Entities

#### ResetPasswords

**File**: `shared-database-module/src/databases/administration/entities/authentication/reset-passwords.entity.ts`

```1:25:shared-database-module/src/databases/administration/entities/authentication/reset-passwords.entity.ts
import { Column, Entity, Index, JoinColumn, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { AdminUsers } from '../admin-users/admin-users.entity'

@Entity({ schema: 'authentication', name: 'reset_passwords', comment: 'Store information to reset the password of User' })
export class ResetPasswords {
  @PrimaryGeneratedColumn()
    id: number

  @Index()
  @Column({ type: 'integer', nullable: true, comment: 'Foreign Key from admin_user' })
    admin_user_id: number

  @Column({ type: 'uuid', comment: 'UUID to track request of reset password' })
    uuid: string

  @Column({ type: 'boolean', default: false, comment: 'When user resets the password, we will update this flag to true.' })
    is_expired: boolean

  @UpdateDateColumn({ type: 'timestamp with time zone', comment: 'After 24 hours of request, user will not be allowed to reset the password.' })
    updated_at: Date

  @OneToOne(() => AdminUsers, (adminUser: AdminUsers) => adminUser.reset_password, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'admin_user_id', referencedColumnName: 'id' })
    admin_user?: AdminUsers | null
}
```

- `@Entity({ schema: 'authentication', name: 'reset_passwords', ... })`:
  - Maps this class to table `authentication.reset_passwords`.
- `id`:
  - `@PrimaryGeneratedColumn()`:
    - Auto-incrementing integer primary key.
- `admin_user_id`:
  - `@Index()`:
    - Adds DB index for faster lookups by `admin_user_id`.
  - `@Column({ type: 'integer', nullable: true, ... })`:
    - FK to `admin_users.id`; nullable allows orphaned reset records if user is deleted.
- `uuid: string`:
  - `@Column({ type: 'uuid', ... })`:
    - Stores the reset token.
- `is_expired: boolean`:
  - `@Column({ type: 'boolean', default: false, ... })`:
    - Indicates if token can still be used.
- `updated_at: Date`:
  - `@UpdateDateColumn({ type: 'timestamp with time zone', ... })`:
    - Automatically set on insert and each update; used for expiry calculation (24 hours).
- Relation to `AdminUsers`:
  - `@OneToOne(() => AdminUsers, (adminUser) => adminUser.reset_password, { onDelete: 'CASCADE' })`:
    - Each reset record is tied to exactly one admin user.
    - If admin is deleted, related reset records are deleted automatically.
  - `@JoinColumn({ name: 'admin_user_id', referencedColumnName: 'id' })`:
    - Specifies the FK column and which PK column it references.

#### AdminUsers

**File**: `shared-database-module/src/databases/administration/entities/admin-users/admin-users.entity.ts`

```1:77:shared-database-module/src/databases/administration/entities/admin-users/admin-users.entity.ts
import * as bcrypt from 'bcryptjs'
import { BeforeInsert, Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { PasswordSalts, ResetPasswords } from '../authentication'
import { PermissionSets } from '../authentication/permission-sets.entity'
import { userRoles } from '../../../../shared/enums/user.enums'
import { getAllEnumValues } from '../../../../shared/functions/enum.helper'

@Entity({ schema: 'authentication', name: 'admin_users', comment: 'Store all the admin user details' })
export class AdminUsers {
  @PrimaryGeneratedColumn()
    id: number

  @Index({ unique: true })
  @Column({ type: 'varchar', length: 255, comment: 'Email of the admin user. [Encrypted value stored]' })
    email: string

  @Column({ type: 'text', comment: 'Password of the admin user [Encrypted value stored]' })
    password: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'First name of the admin user [Encrypted value stored]' })
    first_name?: string

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Last name of the admin user [Encrypted value stored]' })
    last_name?: string

  @Column({ type: 'boolean', default: false, comment: 'Indicates whether user enabled 2FA.' })
    is_2fa_enabled?: boolean | false

  @Column({ type: 'varchar', length: 255, nullable: true, comment: 'Secret key for 2FA.' })
    secret_2fa?: string | null

  @Column({ type: 'int', nullable: true, comment: 'Email verification code specifically for setting up 2FA.' })
    email_2fa_setup_code?: number | null

  @Column({ type: 'timestamp', nullable: true, comment: 'Date and time of the last login.' })
    last_login_date_time?: Date

  @Index()
  @Column({ type: 'int', nullable: true, comment: 'Foreign key from the authentication.permission_sets table' })
    permission_set_id?: number | null

  @ManyToOne(() => PermissionSets, (permissionSet) => permissionSet.id, { onDelete: 'SET NULL' })
  @JoinColumn({ name: 'permission_set_id', referencedColumnName: 'id' })
    permission_set?: PermissionSets | null

  @Column({ type: 'varchar', nullable: true, length: 255, comment: getAllEnumValues(userRoles) })
    role: userRoles

  @Column({ type: 'smallint', default: 1, comment: 'Current status of the record. 0 = Inactive, 1 = Active' })
    status: number

  @CreateDateColumn({ type: 'timestamp' })
    created_datetime?: Date

  @UpdateDateColumn({ type: 'timestamp' })
    updated_datetime?: Date

  @OneToOne(() => PasswordSalts, (passwordSalt) => passwordSalt.admin_user)
    password_salt?: PasswordSalts

  @OneToOne(() => ResetPasswords, (resetPassword) => resetPassword.admin_user)
    reset_password?: ResetPasswords[]

  @BeforeInsert()
  async hashPassword () {
    if (this.password) {
      if (!this.password_salt?.salt) {
        throw new Error('Salt is required to hash the password')
      }
      this.password = await bcrypt.hash(this.password, this.password_salt.salt)
    }
  }

  async validatePassword (password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password)
  }
}
```

- Decorates the `admin_users` table with:
  - Unique index on `email`.
  - Fields for name, 2FA flags, permission set, role, status, timestamps.
- Relations:
  - `password_salt`:
    - One-to-one with `PasswordSalts` entity; stores hashing salt for this user.
  - `reset_password`:
    - One-to-one back-reference to `ResetPasswords` reset record(s).
- `@BeforeInsert() async hashPassword ()`:
  - Lifecycle hook that automatically hashes `this.password` before the entity is inserted:
    - Checks `if (this.password)` to avoid running when password is empty.
    - Checks `if (!this.password_salt?.salt)`:
      - Throws an error if a salt is not present; enforces presence of a salt.
    - `this.password = await bcrypt.hash(this.password, this.password_salt.salt)`:
      - Hashes the password using the given salt and replaces the plain text.
- `async validatePassword (password: string): Promise<boolean>`:
  - Uses `bcrypt.compare` to verify the given plain-text password against the stored hash.
  - Returns boolean result to login logic.

---

### AdminUsersRepository

**File**: `src/admin-users/admin-users.repository.ts`

#### Imports and class declaration

```1:20:src/admin-users/admin-users.repository.ts
import { DataSource, FindOptionsWhere, Repository } from 'typeorm'
import { Injectable, NotFoundException } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'

import * as bcrypt from 'bcryptjs'
import * as entity from '@entities/administration/admin-users/admin-users.entity'
import { adminUserStatus } from './enums/admin-users.enums'
import { findRecordOrThrowError } from '../utils/functions/database.helper'
import * as authenticationEntity from '@entities/administration/authentication'
import { InjectDataSource } from '@nestjs/typeorm'

@Injectable()
export class AdminUsersRepository extends Repository<entity.AdminUsers> {
  constructor (
    @InjectDataSource('administration_database')
    readonly dataSource: DataSource,
    private readonly configService: ConfigService
  ) {
    super(entity.AdminUsers, dataSource.createEntityManager())
  }
}
```

- Imports:
  - `DataSource`, `FindOptionsWhere`, `Repository`: TypeORM classes for DB access and repository typing.
  - `Injectable`, `NotFoundException`: NestJS decorators and error class.
  - `ConfigService`: used to read config values such as `bcrypt.saltRounds`.
  - `bcryptjs`: used for password hashing.
  - `entity.AdminUsers`: entity type for admin users.
  - `adminUserStatus`: enum for active/inactive admin status.
  - `findRecordOrThrowError`: shared DB helper for lookups with error handling.
  - `authenticationEntity`: to reference `PasswordSalts` for saving salts.
  - `InjectDataSource`: decorator to inject a named TypeORM data source.
- `@Injectable()`:
  - Makes this custom repository injectable within NestJS.
- `export class AdminUsersRepository extends Repository<entity.AdminUsers>`:
  - Custom repository that extends TypeORM’s `Repository` for `AdminUsers`.
- Constructor:
  - Injects the `'administration_database'` data source and `ConfigService`.
  - Calls the base `Repository` constructor with:
    - the `AdminUsers` entity,
    - an entity manager created from that data source.

#### `findAdminUser`

```28:44:src/admin-users/admin-users.repository.ts
async findAdminUser (email?: string, adminUserId?: number): Promise<entity.AdminUsers | null> {
  // Initialize the where clause with the condition for active admin users.
  const where: FindOptionsWhere<entity.AdminUsers> = { status: adminUserStatus.Active }

  // Add the email condition if provided.
  if (email) {
    where.email = email
  }

  // Add the adminUserId condition if provided.
  if (adminUserId) {
    where.id = adminUserId
  }

  // Perform the database query to find the admin user with optional password salt relation.
  return await this.findOne({ where, relations: ['password_salt'] })
}
```

- `async findAdminUser (email?, adminUserId?)`:
  - Returns an active `AdminUsers` record or `null` if not found.
- `const where: FindOptionsWhere<entity.AdminUsers> = { status: adminUserStatus.Active }`:
  - Starts the query with `status = Active` to only include active users.
- `if (email) { where.email = email }`:
  - If an email is provided, add it to the `where` conditions.
- `if (adminUserId) { where.id = adminUserId }`:
  - If an ID is provided, also constrain by `id`.
- `return await this.findOne({ where, relations: ['password_salt'] })`:
  - Executes a query to find the first matching admin user.
  - Eager-loads the `password_salt` relation so password hashing/validation has access to the salt.

#### `setTwoFactorAuthenticationSecret`

```52:61:src/admin-users/admin-users.repository.ts
async setTwoFactorAuthenticationSecret (secret: string, adminUserId: number): Promise<void> {
  // Find the active admin user record based on adminUserId or throw an error.
  const dbAdminUser = await findRecordOrThrowError(this.manager, entity.AdminUsers, 'id', adminUserId, { status: adminUserStatus.Active })

  // Update the two-factor authentication secret.
  dbAdminUser.secret_2fa = secret

  // Save the updated admin user record.
  await this.save(dbAdminUser)
}
```

- `async setTwoFactorAuthenticationSecret (secret, adminUserId)`:
  - Used by the authentication service to set a user’s 2FA secret.
- `findRecordOrThrowError(...)`:
  - Ensures there is an active admin user with that `id`.
  - Throws a `NotFoundException` if not found.
- `dbAdminUser.secret_2fa = secret`:
  - Assigns the new 2FA secret to the user entity.
- `await this.save(dbAdminUser)`:
  - Persists the updated entity in the database.

#### `setTwoFactorAuthenticationFlag`

```69:80:src/admin-users/admin-users.repository.ts
async setTwoFactorAuthenticationFlag (isEnable: boolean, adminUserId: number): Promise<void> {
  // Find the active admin user record based on adminUserId or throw an error.
  const dbAdminUser = await findRecordOrThrowError(this.manager, entity.AdminUsers, 'id', adminUserId, { status: adminUserStatus.Active })

  // Update the two-factor authentication flag.
  dbAdminUser.is_2fa_enabled = isEnable
  // Remove code to setup 2FA
  dbAdminUser.email_2fa_setup_code = null

  // Save the updated admin user record.
  await this.save(dbAdminUser)
}
```

- `async setTwoFactorAuthenticationFlag (isEnable, adminUserId)`:
  - Enables or disables 2FA for a specific admin user.
- Again uses `findRecordOrThrowError` to ensure a valid active user.
- `dbAdminUser.is_2fa_enabled = isEnable`:
  - Sets the 2FA-enabled status.
- `dbAdminUser.email_2fa_setup_code = null`:
  - Clears the setup verification code so it cannot be reused.
- `await this.save(dbAdminUser)`:
  - Saves the updated record.

#### `updatePassword`

```88:103:src/admin-users/admin-users.repository.ts
async updatePassword (newPassword: string, adminUserId: number): Promise<void> {
  // Find the active admin user record based on adminUserId or throw an error.
  const dbAdminUser = await this.findOne({ where: { id: adminUserId, status: adminUserStatus.Active }, relations: ['password_salt'] })
  if (!dbAdminUser || !dbAdminUser.password_salt) {
    throw new NotFoundException('No user found.')
  }
  // Generate salt
  const salt = await bcrypt.genSalt(this.configService.get('bcrypt.saltRounds'))
  // Update the password.
  dbAdminUser.password = await bcrypt.hash(newPassword, salt)
  dbAdminUser.password_salt.salt = salt

  // Save the updated admin user record.
  await this.save(dbAdminUser)
  await this.manager.save(authenticationEntity.PasswordSalts, dbAdminUser.password_salt)
}
```

- `async updatePassword (newPassword, adminUserId)`:
  - Called during password reset to update the admin’s password and salt.
- `const dbAdminUser = await this.findOne({ where: { id: adminUserId, status: adminUserStatus.Active }, relations: ['password_salt'] })`:
  - Looks up an active admin with the given ID, including their `password_salt`.
- Condition:
  - `if (!dbAdminUser || !dbAdminUser.password_salt) { throw new NotFoundException('No user found.') }`:
    - If user or salt record is missing, throws 404.
- `const salt = await bcrypt.genSalt(this.configService.get('bcrypt.saltRounds'))`:
  - Generates a new bcrypt salt using configured rounds.
- `dbAdminUser.password = await bcrypt.hash(newPassword, salt)`:
  - Hashes the new password with the new salt and stores it.
- `dbAdminUser.password_salt.salt = salt`:
  - Updates the salt value in the `PasswordSalts` entity.
- Save operations:
  - `await this.save(dbAdminUser)`:
    - Persists the updated user.
  - `await this.manager.save(authenticationEntity.PasswordSalts, dbAdminUser.password_salt)`:
    - Persists the updated salt record in the `PasswordSalts` table.

---

### Helper: findRecordOrThrowError

**File**: `src/utils/functions/database.helper.ts` (excerpt)

```189:210:src/utils/functions/database.helper.ts
export const findRecordOrThrowError = async <T extends ObjectLiteral>( // eslint-disable-line
  manager: EntityManager,
  table: EntityTarget<T>, // eslint-disable-line
  columnName: string,
  id?: number | string | null,
  conditions: FindOptionsWhere<T> = {}, // eslint-disable-line
  customErrorMessage = '',
  relations: string[] = []
): Promise<T> => {
  const dbRecord = await manager.findOne(table, {
    where: {
      ...(id && { [columnName]: id }),
      ...conditions
    },
    relations
  })
  if (!dbRecord) {
    throw new NotFoundException(customErrorMessage ?? `Record with ${columnName} '${id}' not found`)
  } else {
    return dbRecord
  }
}
```

- Generic helper to fetch a record or fail fast:
  - `<T extends ObjectLiteral>`:
    - Generic type parameter so it can work with any entity.
- Parameters:
  - `manager`: TypeORM `EntityManager` used to query the DB.
  - `table`: entity target (class or table name).
  - `columnName`: the column to match against (e.g. `'email'` or `'id'`).
  - `id`: the value for `columnName` (optional).
  - `conditions`: extra `where` conditions (e.g. `{ status: Active }`).
  - `customErrorMessage`: optional override of the default error message.
  - `relations`: list of relation names to eager-load.
- `const dbRecord = await manager.findOne(table, { ... })`:
  - Builds a `where` object by:
    - spreading `{ [columnName]: id }` only if `id` is truthy,
    - spreading any additional `conditions`.
  - Also passes requested `relations`.
- Condition:
  - `if (!dbRecord) { throw new NotFoundException(customErrorMessage ?? ...) }`:
    - If no record is found:
      - Throws HTTP 404 with either a custom message or a default of `"Record with <columnName> '<id>' not found"`.
  - `else { return dbRecord }`:
    - If found, returns the entity to the caller (repos and services).

---

With these sections, all core authentication-related components—controller, service, DTOs, strategies, guards, repositories, entities, and the key helper—are now covered with chunk‑plus‑explanation documentation in `AUTHENTICATION.md`.


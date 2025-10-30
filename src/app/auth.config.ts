import { AuthConfig } from "angular-oauth2-oidc";


export const auth: AuthConfig = {
  issuer: 'https://accounts.google.com',
  redirectUri: window.location.origin,
  clientId: '713012688808-8ar7tot2q2pgoe9bbs9pnpri8b55qol7.apps.googleusercontent.com',
  scope: 'openid profile email', //quais informações e permissões o seu app quer acessar da conta do usuário (no caso, a do Google).
  strictDiscoveryDocumentValidation: false
}

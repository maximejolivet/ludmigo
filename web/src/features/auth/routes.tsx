import { Route } from 'react-router';
import { AccountPage } from './AccountPage';
import { ForgotPasswordPage } from './ForgotPasswordPage';
import { ResetPasswordPage } from './ResetPasswordPage';
import { SignInPage } from './SignInPage';
import { SignOutPage } from './SignOutPage';
import { SignUpPage } from './SignUpPage';

// Routes d'authentification : inscription, connexion, mot de passe oublié, nouveau mot de passe, compte, déconnexion
// Authentication routes: sign-up, sign-in, forgot password, new password, account, sign-out
export const authRoutes = (
  <>
    <Route path="inscription" element={<SignUpPage />} />
    <Route path="connexion" element={<SignInPage />} />
    <Route path="mot-de-passe-oublie" element={<ForgotPasswordPage />} />
    <Route path="reinitialiser-mot-de-passe" element={<ResetPasswordPage />} />
    <Route path="compte" element={<AccountPage />} />
    <Route path="deconnexion" element={<SignOutPage />} />
  </>
);

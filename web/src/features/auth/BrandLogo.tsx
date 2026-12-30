import { Link } from 'react-router';
import logoDark from '../../assets/logos/logo-baseline-ludmigo-couleur-noir.svg';
import logoLight from '../../assets/logos/logo-baseline-ludmigo-couleur-blanc.svg';

// Logo au-dessus de la carte, qui ramène à l'accueil. La version blanche s'affiche en mode soirée (voir tailwind.css)
// Logo above the card, linking back home. The white version shows in evening mode (see tailwind.css)
export function BrandLogo() {
  return (
    <Link to="/" aria-label="Ludmigo, accueil" className="mb-5 flex justify-start">
      <img src={logoDark} alt="" className="brand-logo-dark h-12 w-auto" />
      <img src={logoLight} alt="" className="brand-logo-light h-12 w-auto" />
    </Link>
  );
}

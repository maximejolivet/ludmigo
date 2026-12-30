import { useState } from 'react';

// Affichage des erreurs : un champ montre son erreur après l'avoir quitté, ou après un envoi
// Error display: a field shows its error after leaving it, or after a submit
export function useFieldState<K extends string>(clientErrors: Partial<Record<K, string | undefined>>) {
  const [touched, setTouched] = useState<Partial<Record<K, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);

  return {
    shown: (field: K): string | undefined => (touched[field] || submitted ? clientErrors[field] : undefined),
    touch: (field: K) => setTouched((current) => ({ ...current, [field]: true })),
    // Marque tout comme affiché et renvoie les champs refusés, dans l'ordre donné
    // Marks everything as shown and returns the refused fields, in the given order
    submit: (order: K[]): K[] => {
      setSubmitted(true);
      return order.filter((field) => clientErrors[field] !== undefined);
    },
  };
}

// Place le curseur sur un champ par son id / Moves focus to a field by its id
export function focusField(id: string | undefined) {
  if (id) document.getElementById(id)?.focus();
}

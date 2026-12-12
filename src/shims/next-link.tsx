import { forwardRef, type AnchorHTMLAttributes, type MouseEvent } from 'react';
import { Link, type LinkProps } from 'react-router-dom';

/**
 * Shim d'export : les composants repris tels quels importent `next/link`.
 * Ce composant rend un lien react-router avec la même API (href, className…).
 */
export type NextLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> &
  Pick<LinkProps, 'to' | 'replace'> & { href?: string };

const NextLink = forwardRef<HTMLAnchorElement, NextLinkProps>(function NextLink(
  { href, to, replace, onClick, ...props },
  ref,
) {
  const target = to ?? href ?? '/';
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    // Les ancres internes (#tarifs, #contenu…) restent des ancres navigateur natives.
    if (typeof target === 'string' && target.startsWith('#')) {
      event.preventDefault();
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };
  return <Link ref={ref} to={target} replace={replace} onClick={handleClick} {...props} />;
});

export default NextLink;

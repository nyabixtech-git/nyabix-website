import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Anchor for "#section" links that works from root, subpaths, and every subroute.
 * On the home page it scrolls smoothly to the section;
 * on subroutes it navigates cleanly to "/#section" (relative to router basename).
 */
export default function SectionLink({ href = '', onClick, children, ...rest }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHash = href.startsWith('#') && href.length > 1;
  const base = import.meta.env.BASE_URL || '/';
  const resolvedHref = isHash ? `${base}${href}` : href;

  const handleClick = (e) => {
    onClick?.(e);
    if (!isHash) return;
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (pathname === '/' && el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `${base}#${id}`);
      return;
    }
    e.preventDefault();
    navigate(`/#${id}`);
  };

  return <a href={resolvedHref} onClick={handleClick} {...rest}>{children}</a>;
}

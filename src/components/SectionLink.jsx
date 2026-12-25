import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Anchor for "#section" links that works from root and every subroute.
 * On the home page it scrolls smoothly to the section;
 * on subroutes it navigates cleanly to "/#section".
 */
export default function SectionLink({ href = '', onClick, children, ...rest }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHash = href.startsWith('#') && href.length > 1;
  const resolvedHref = isHash ? `/${href}` : href;

  const handleClick = (e) => {
    onClick?.(e);
    if (!isHash) return;
    const id = href.slice(1);
    const el = document.getElementById(id);
    if (pathname === '/' && el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `/#${id}`);
      return;
    }
    e.preventDefault();
    navigate(`/#${id}`);
  };

  return <a href={resolvedHref} onClick={handleClick} {...rest}>{children}</a>;
}

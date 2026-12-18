import React from 'react';

// Custom useNavigate hook that triggers full browser page loads/reloads
export const useNavigate = () => {
  return (to: string | number) => {
    if (typeof to === 'number') {
      window.history.go(to);
    } else {
      window.location.href = to;
    }
  };
};

// Custom Link component that uses standard <a> anchor tags to force browser page loads
export const Link = React.forwardRef<HTMLAnchorElement, any>(({ to, children, ...props }, ref) => {
  return (
    <a href={to} ref={ref} {...props}>
      {children}
    </a>
  );
});

Link.displayName = 'Link';

// Custom NavLink component that provides isActive state based on window.location.pathname
// but yields a real browser-level reload on click rather than a virtual SPA transition
export const NavLink = ({ to, children, className, end, ...props }: any) => {
  const currentPath = window.location.pathname;
  let isActive = false;
  if (to === '/') {
    isActive = currentPath === '/';
  } else {
    isActive = end ? currentPath === to : currentPath.startsWith(to);
  }
  
  const resolvedClassName = typeof className === 'function' ? className({ isActive }) : className;
  const resolvedChildren = typeof children === 'function' ? children({ isActive }) : children;

  return (
    <a href={to} className={resolvedClassName} {...props}>
      {resolvedChildren}
    </a>
  );
};

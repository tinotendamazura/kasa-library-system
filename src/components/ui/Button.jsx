import React from 'react';
import { Link } from 'react-router-dom';

const base =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition duration-150 ease-out hover:-translate-y-0.5 hover:shadow-lift motion-reduce:hover:translate-y-0';

const variants = {
  gold: 'bg-gold text-navy',
  cream: 'bg-cream text-navy',
  navy: 'bg-navy text-cream',
  outline: 'border border-navy bg-white text-navy',
};

// Renders a router link, an external link or a button depending on the props
const Button = ({ to, href, variant = 'gold', className = '', children, ...rest }) => {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return <Link to={to} className={classes} {...rest}>{children}</Link>;
  }
  if (href) {
    return <a href={href} className={classes} {...rest}>{children}</a>;
  }
  return <button type="button" className={classes} {...rest}>{children}</button>;
};

export default Button;

'use client';

export default function Button({
  children,
  href,
  variant = 'primary',
  className = '',
  ...rest           // captures target, rel, aria-label, download, onClick, etc.
}) {
  const styles = {
    primary:   'bg-blue-600 hover:bg-blue-700 active:scale-95 text-white',
    secondary: 'border border-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 active:scale-95',
  };

  return (
    <a
      href={href}
      className={`px-6 py-1.5 rounded-full font-medium transition-all duration-200 ${styles[variant]} ${className}`}
      {...rest}
    >
      {children}
    </a>
  );
}
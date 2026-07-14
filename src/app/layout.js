import './globals.css';


export const metadata = {
  title: 'Rajat | Portfolio',
  description: 'Full Stack Developer Portfolio built with Next.js',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-gray-900 dark:bg-slate-950 dark:text-white antialiased">
         {children}
      </body>
    </html>
  );
}
import './globals.css';

export const metadata = {
  title: 'Pokédex Next.js',
  description: 'Un Pokédex développé avec Next.js et PokéAPI',
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

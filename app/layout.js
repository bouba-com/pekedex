import "./globals.css";

export const metadata = {
  title: "Pokédex",
  description: "Les 100 premiers Pokémon",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

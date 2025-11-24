import "./globals.css";

export const metadata = {
  title: "Kul-si • Classifieds for Syria & Middle East",
  description: "Kul-si – simple classifieds marketplace for Syria and the wider Middle East.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar">
      <body>{children}</body>
    </html>
  );
}

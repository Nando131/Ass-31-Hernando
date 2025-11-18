import "./globals.css";

export const metadata = {
  title: "SSG & SSR Demo",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

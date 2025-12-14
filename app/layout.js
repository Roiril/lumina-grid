import "./globals.css";

export const metadata = {
  title: "Lumina Grid",
  description: "Web Tenori-On",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
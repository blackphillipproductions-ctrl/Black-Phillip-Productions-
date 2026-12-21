import "./globals.css";

export const metadata = {
  title: "Black Phillip Productions | Stories Worth Telling",
  description: "Independent dramas, comics, original series, art, creative services, and merchandise from Black Phillip Productions."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

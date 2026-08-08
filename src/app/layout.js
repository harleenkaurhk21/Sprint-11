export const metadata = {
  title: "Cine-Stream",
  description: "Movie application with automated testing",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
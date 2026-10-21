// El <html> y <body> viven en [locale]/layout.tsx para poder
// declarar el idioma correcto en cada página.
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
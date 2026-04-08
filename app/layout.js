import './globals.css'

export const metadata = {
  title: 'Grooving Tattoo Studio | Tatuajes en Caballito, Buenos Aires',
  description: 'Estudio de tatuajes en Caballito, Buenos Aires. Griselda Aranda y Gustavo Caligiuri, más de 20 años de experiencia.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Space+Grotesk:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  )
}

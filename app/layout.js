import './globals.css'

export const metadata = {
  title: 'BFHL Tree Analyzer',
  description: 'Bajaj Finserv Health Dev Challenge — Graph Tree Hierarchy Analyzer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

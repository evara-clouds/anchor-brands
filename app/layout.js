import './globals.css'

export const metadata = {
  title: 'anchor-brands | Phone & PC deals',
  description: 'Buy Samsung, iPhone and PCs in Kenya. Local stock and direct imports.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ background: '#060608', color: '#f0f2f8' }}>
        {children}
      </body>
    </html>
  )
}

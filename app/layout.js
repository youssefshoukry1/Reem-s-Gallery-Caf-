import './style.css'

export const metadata = {
  title: 'Reem’s Gallery & Café | Berlin Charlottenburg',
  description: 'Kunst, Kaffee und Bistro am Klausenerplatz in Berlin-Charlottenburg.'
}

export default function Layout({ children }) {
  return <html lang="de"><body>{children}</body></html>
}

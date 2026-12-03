import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Privacidad · Demo Tracklist',
}

const CONTACT = 'aguerrero0615@gmail.com'

export default function PrivacyPage() {
  return (
    <main className="mx-auto min-h-dvh w-full max-w-2xl px-6 py-10">
      <Link href="/login" className="text-sm text-primary">← Volver</Link>
      <h1 className="mt-6 text-3xl font-bold tracking-tight">Política de privacidad</h1>
      <p className="mt-2 text-sm text-muted">Última actualización: 2 de diciembre de 2026</p>

      <div className="mt-8 space-y-6 leading-relaxed">
        <p>
          Demo Tracklist es un proyecto personal y experimental, sin fines comerciales, para
          ayudar a completar las tareas del día. Esta página explica qué datos guarda y para qué.
        </p>

        <section>
          <h2 className="text-lg font-bold">Qué datos guardamos</h2>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-muted">
            <li>De tu cuenta de Google: tu nombre y tu correo electrónico, solo para iniciar sesión.</li>
            <li>De tu perfil, lo que tú escribes: nombre para mostrar, género (opcional), fecha de nacimiento (opcional) el color principal que elijas para personalizar la app y las opciones de tu avatar (personaje, tono de piel, color de cabello y traje).</li>
            <li>Más adelante, el contenido que crees en la app, como tus tickets y misiones.</li>
          </ul>
          <p className="mt-2 text-muted">No pedimos contraseñas y no accedemos a tu Gmail, contactos ni archivos.</p>
        </section>

        <section>
          <h2 className="text-lg font-bold">Para qué los usamos</h2>
          <p className="mt-2 text-muted">
            Solo para que la app funcione para ti: reconocerte al entrar y mostrarte tu información.
            No vendemos ni compartimos tus datos con terceros para publicidad.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold">Dónde viven y quién los protege</h2>
          <p className="mt-2 text-muted">
            Los datos se guardan en Supabase (base de datos y autenticación) y la app se sirve desde
            Vercel. Cada persona solo puede leer y modificar su propia información.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-bold">Tus derechos</h2>
          <p className="mt-2 text-muted">
            Puedes pedir que te mostremos, corrijamos o borremos tus datos escribiendo a{' '}
            <a className="text-primary underline" href={`mailto:${CONTACT}`}>{CONTACT}</a>.
          </p>
        </section>
      </div>
    </main>
  )
}

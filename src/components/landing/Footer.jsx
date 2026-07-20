export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 text-sm text-center py-8">
      <p>© {new Date().getFullYear()} LinguaShield. Procesamiento 100% local.</p>
      <p className="mt-1">GDPR · CCPA · LGPD · ISO 27001</p>
    </footer>
  )
}
// Remonté à chaque changement de page (contrairement au layout) : sert de
// support au fondu d'entrée des pages (voir .page-in dans globals.css).
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}

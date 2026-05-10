export default function Footer() {
  return (
    <footer className="border-t mt-16 py-8">
      <div className="max-w-6xl mx-auto px-4 text-center text-muted-foreground text-sm">
        <p>© {new Date().getFullYear()} LynxCMS. Powered by Next.js & AI.</p>
      </div>
    </footer>
  );
}

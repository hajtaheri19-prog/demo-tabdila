export default function Footer() {
  return (
    <footer className="py-6 text-center text-muted-foreground">
      <div className="container mx-auto">
        <p className="text-sm">&copy; {new Date().getFullYear()} Sokhanvar. All rights reserved.</p>
      </div>
    </footer>
  );
}

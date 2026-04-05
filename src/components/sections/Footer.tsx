export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-card-border">
      <div className="max-w-6xl mx-auto text-center text-muted text-sm">
        <p>&copy; {new Date().getFullYear()} Tongswan. All rights reserved.</p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { Layers } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t py-6 mt-auto">
      <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <Link href="/" className="flex items-center gap-2 font-medium text-foreground">
          <Layers className="h-4 w-4" />
          PageCraft Studio
        </Link>
        <p>Create beautiful landing pages for small businesses in minutes.</p>
      </div>
    </footer>
  );
}

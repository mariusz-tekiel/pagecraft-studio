import Link from "next/link";
import { Layers } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-lg">
          <Layers className="h-5 w-5 text-primary" />
          PageCraft Studio
        </Link>
        <nav className="flex items-center gap-2">
          <Link href="/dashboard" className={cn(buttonVariants({ variant: "ghost" }))}>
            Dashboard
          </Link>
          <Link href="/projects/new" className={cn(buttonVariants())}>
            + New Page
          </Link>
        </nav>
      </div>
    </header>
  );
}

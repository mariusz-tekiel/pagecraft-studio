"use client";

import Link from "next/link";
import { AlertCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Navbar from "@/components/layout/Navbar";

export default function DashboardError({ error }: { error: Error }) {
  const isDbError =
    error.message.includes("reach database") ||
    error.message.includes("connection") ||
    error.message.includes("ECONNREFUSED") ||
    error.message.includes("PrismaClient");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20">
        <div className="max-w-md text-center">
          <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mx-auto mb-4">
            <AlertCircle className="h-8 w-8 text-destructive" />
          </div>
          <h1 className="text-xl font-bold mb-2">
            {isDbError ? "Database not connected" : "Something went wrong"}
          </h1>
          {isDbError ? (
            <div className="text-muted-foreground text-sm space-y-3">
              <p>
                The app cannot reach your PostgreSQL database. Make sure your{" "}
                <code className="bg-muted px-1 rounded text-xs">.env</code> file has a
                valid <code className="bg-muted px-1 rounded text-xs">DATABASE_URL</code>.
              </p>
              <div className="bg-muted rounded-lg p-4 text-left text-xs font-mono">
                <p className="text-muted-foreground mb-1"># .env</p>
                <p>DATABASE_URL=&quot;postgresql://user:pass@host:5432/db&quot;</p>
              </div>
              <p>
                Free options:{" "}
                <a
                  href="https://neon.tech"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary"
                >
                  Neon.tech
                </a>{" "}
                ·{" "}
                <a
                  href="https://supabase.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline text-primary"
                >
                  Supabase
                </a>
              </p>
              <p className="text-xs">
                After updating <code className="bg-muted px-1 rounded">DATABASE_URL</code>,
                run:{" "}
                <code className="bg-muted px-1 rounded">npm run db:push &amp;&amp; npm run db:seed</code>
              </p>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">{error.message}</p>
          )}
          <div className="mt-6">
            <Link href="/" className={cn(buttonVariants({ variant: "outline" }))}>
              Back to Home
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

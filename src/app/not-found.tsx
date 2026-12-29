import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { businessConfig } from "@/config/business";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#EDF8FF] px-4 py-16">
      <Container className="max-w-lg text-center">
        <div className="rounded-2xl border border-[#D5E6F5] bg-white p-8 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#007BC5]">
            {businessConfig.name}
          </p>
          <h1 className="font-heading mt-2 text-3xl font-extrabold text-[#06274B]">
            Page Not Found
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#46566B]">
            The page you requested is not available. Return to our main page to
            explore our five-step water tank cleaning process or request a
            quotation in Trichy.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#007BC5] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#005BAA]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </Container>
    </main>
  );
}

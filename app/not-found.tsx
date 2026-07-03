import Link from "next/link";
import { ArrowLeft, Building2 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center p-6">
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative text-center max-w-md">
        <div className="inline-flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl bg-gradient-gold flex items-center justify-center">
            <Building2 className="w-6 h-6 text-navy-950" />
          </div>
        </div>

        <h1 className="text-8xl font-bold font-manrope gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-bold text-white mb-3">Page Not Found</h2>
        <p className="text-white/45 mb-8 leading-relaxed">
          The page you are looking for does not exist or has been moved.
          Please check the URL or navigate back to the homepage.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-gold text-navy-950 font-semibold text-sm shadow-gold hover:shadow-gold-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}

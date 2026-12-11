import {
  Bot,
  BookOpen,
  Calculator,
  LineChart,
  MapPin,
  Search,
  ShoppingBag,
  Users,
  Wallet,
} from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";

export function ProjectPreview({ project }: { project: ProjectItem }) {
  const domain = project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "");

  return (
    <div className="relative overflow-hidden rounded-xl border border-gold-border bg-navy-deep shadow-inner">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-navy-secondary px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-gold-primary/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold-light/60" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
        </div>
        <div className="mx-3 flex-1 truncate rounded-md border border-white/10 bg-navy-deep/70 px-2.5 py-1 text-center font-mono text-[10px] text-text-muted">
          {domain}
        </div>
        <span className="font-mono text-[10px] font-semibold text-gold-light">LIVE</span>
      </div>

      {/* App-Specific UI Preview */}
      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.03]">
        {project.previewTheme === "workzy" ? <WorkzyPreview /> : null}
        {project.previewTheme === "punarnova" ? <PunarNovaPreview /> : null}
        {project.previewTheme === "fintrack" ? <FinTrackPreview /> : null}
      </div>
    </div>
  );
}

function WorkzyPreview() {
  return (
    <div className="relative min-h-[240px] bg-gradient-to-br from-[#081426] via-[#0F1E33] to-[#14243B] p-4 text-left text-slate-100 sm:min-h-[275px]">
      {/* App Navbar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gold-primary text-[11px] font-bold text-navy-deep">
            W
          </div>
          <span className="text-xs font-semibold tracking-tight text-white">workzy</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-gold-light/25 bg-white/5 px-2.5 py-1 text-[10px] text-slate-300">
          <Search className="h-3 w-3 text-gold-light" />
          <span>Find local services &amp; workers...</span>
        </div>
      </div>

      {/* Map + Service Cards + AI Chatbot */}
      <div className="mt-3 grid grid-cols-12 gap-3">
        <div className="col-span-7 space-y-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
            <div className="flex items-center justify-between text-[10px] text-slate-300">
              <span className="inline-flex items-center gap-1 text-gold-light">
                <MapPin className="h-3 w-3" /> Local Service Map
              </span>
              <span className="text-text-muted">OpenStreetMap</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {["Electricians", "Plumbing", "Home Repair", "Tech Support"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded border border-white/10 bg-white/[0.04] px-2 py-1.5 text-[10px] text-slate-200"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-gold-primary/35 bg-gold-primary/10 px-3 py-2 text-[10px]">
            <span className="text-gold-light">REST API + MongoDB Atlas</span>
            <span className="rounded bg-gold-primary/20 px-1.5 py-0.5 text-gold-light">
              MERN
            </span>
          </div>
        </div>

        {/* AI Chatbot Panel */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-gold-primary/30 bg-[#0A182B] p-2.5">
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-1.5">
            <Bot className="h-3.5 w-3.5 text-gold-primary" />
            <span className="text-[10px] font-semibold text-gold-light">
              AI Assistant
            </span>
          </div>
          <div className="my-2 space-y-1.5 text-[9px]">
            <div className="rounded-md bg-white/5 p-1.5 text-slate-300">
              Need a verified service nearby?
            </div>
            <div className="ml-3 rounded-md bg-gold-primary/20 p-1.5 text-gold-light">
              Showing top-rated local providers.
            </div>
          </div>
          <div className="rounded border border-white/10 bg-black/25 px-2 py-1 text-[9px] text-slate-400">
            Ask Workzy AI...
          </div>
        </div>
      </div>
    </div>
  );
}

function PunarNovaPreview() {
  return (
    <div className="flex min-h-[210px] bg-[#081426] text-left text-slate-100">
      {/* Sidebar */}
      <div className="w-28 shrink-0 border-r border-white/10 bg-[#06101F] p-3">
        <div className="text-[11px] font-bold tracking-tight text-gold-light">
          PunarNova
        </div>
        <p className="mt-0.5 text-[8px] text-slate-400">
          Reuse More. Waste Less.
        </p>
        <div className="mt-4 space-y-1.5 text-[9px] text-slate-300">
          <div className="rounded bg-gold-primary/15 px-2 py-1 text-gold-light">
            Marketplace
          </div>
          <div className="px-2 py-1 text-slate-400">Textbooks</div>
          <div className="px-2 py-1 text-slate-400">Calculators</div>
          <div className="px-2 py-1 text-slate-400">Electronics</div>
        </div>
      </div>

      {/* Main Campus Grid */}
      <div className="flex-1 p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white">
            Campus Listings
          </span>
          <span className="rounded-full bg-gold-primary/15 px-2 py-0.5 text-[9px] text-gold-light">
            Supabase Auth
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <BookOpen className="h-4 w-4 text-gold-primary" />
            <p className="mt-1.5 text-[10px] font-medium">Engineering Books</p>
            <p className="text-[9px] text-slate-400">Pre-owned • Verified</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <Calculator className="h-4 w-4 text-gold-primary" />
            <p className="mt-1.5 text-[10px] font-medium">Scientific Calc</p>
            <p className="text-[9px] text-slate-400">Campus Swap</p>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-lg border border-gold-primary/25 bg-gold-primary/10 px-2.5 py-1.5 text-[9px]">
            <span className="inline-flex items-center gap-1.5 text-gold-light">
              <ShoppingBag className="h-3 w-3" /> Student-Focused Reuse
            </span>
            <span className="text-gold-light">Next.js</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinTrackPreview() {
  return (
    <div className="min-h-[210px] bg-gradient-to-br from-[#081426] to-[#14243B] p-4 text-left text-slate-100">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-gold-primary/20 text-gold-light">
            <Wallet className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold text-white">FinTrack</span>
        </div>
        <span className="rounded bg-gold-primary/15 px-2 py-0.5 text-[9px] text-gold-light">
          Finance Manager
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between text-[9px] text-slate-400">
            <span>Collections</span>
            <LineChart className="h-3.5 w-3.5 text-gold-primary" />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-white">
            Business Growth
          </p>
          <div className="mt-2 flex items-end gap-1">
            {[35, 55, 45, 72, 65, 88].map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-t bg-gold-primary/80"
                style={{ height: `${Math.round(h / 3.5)}px` }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between text-[9px] text-slate-400">
            <span>Customers</span>
            <Users className="h-3.5 w-3.5 text-gold-primary" />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-white">
            Account Tracking
          </p>
          <div className="mt-2 space-y-1 text-[9px] text-slate-400">
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-4/5 rounded bg-white/10" />
            <div className="h-2 w-3/5 rounded bg-gold-primary/40" />
          </div>
        </div>
      </div>
    </div>
  );
}

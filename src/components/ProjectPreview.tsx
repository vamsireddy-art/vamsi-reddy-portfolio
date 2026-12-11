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
    <div className="relative overflow-hidden rounded-xl border border-border-subtle bg-[#0B0D14] shadow-inner">
      {/* Browser Top Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#121521] px-3.5 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/75" />
        </div>
        <div className="mx-3 flex-1 truncate rounded-md bg-white/5 px-2.5 py-1 text-center font-mono text-[10px] text-zinc-400">
          {domain}
        </div>
        <span className="font-mono text-[10px] text-emerald-400">LIVE</span>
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
    <div className="relative min-h-[240px] bg-gradient-to-br from-[#0F1220] via-[#13172A] to-[#0B0E18] p-4 text-left text-zinc-100 sm:min-h-[280px]">
      {/* App Navbar */}
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-violet-600 text-[11px] font-bold">
            W
          </div>
          <span className="text-xs font-semibold tracking-tight">workzy</span>
        </div>
        <div className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[10px] text-zinc-300">
          <Search className="h-3 w-3 text-violet-400" />
          <span>Find local services &amp; workers...</span>
        </div>
      </div>

      {/* Map + Service Cards + AI Chatbot */}
      <div className="mt-3 grid grid-cols-12 gap-3">
        <div className="col-span-7 space-y-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
            <div className="flex items-center justify-between text-[10px] text-zinc-400">
              <span className="inline-flex items-center gap-1 text-sky-300">
                <MapPin className="h-3 w-3" /> Local Service Map
              </span>
              <span>OpenStreetMap</span>
            </div>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {["Electricians", "Plumbing", "Home Repair", "Tech Support"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded border border-white/10 bg-white/[0.04] px-2 py-1.5 text-[10px] text-zinc-200"
                  >
                    {item}
                  </div>
                )
              )}
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-[10px]">
            <span className="text-violet-200">REST API + MongoDB Atlas</span>
            <span className="rounded bg-violet-500/20 px-1.5 py-0.5 text-violet-300">
              MERN
            </span>
          </div>
        </div>

        {/* AI Chatbot Panel */}
        <div className="col-span-5 flex flex-col justify-between rounded-lg border border-violet-500/30 bg-[#171B2E] p-2.5">
          <div className="flex items-center gap-1.5 border-b border-white/10 pb-1.5">
            <Bot className="h-3.5 w-3.5 text-violet-400" />
            <span className="text-[10px] font-semibold text-violet-200">
              AI Assistant
            </span>
          </div>
          <div className="my-2 space-y-1.5 text-[9px]">
            <div className="rounded-md bg-white/5 p-1.5 text-zinc-300">
              Need a verified service nearby?
            </div>
            <div className="ml-3 rounded-md bg-violet-600/30 p-1.5 text-violet-100">
              Showing top-rated local providers.
            </div>
          </div>
          <div className="rounded border border-white/10 bg-black/25 px-2 py-1 text-[9px] text-zinc-400">
            Ask Workzy AI...
          </div>
        </div>
      </div>
    </div>
  );
}

function PunarNovaPreview() {
  return (
    <div className="flex min-h-[210px] bg-[#07130C] text-left text-zinc-100">
      {/* Sidebar */}
      <div className="w-28 shrink-0 border-r border-emerald-500/15 bg-[#06110A] p-3">
        <div className="text-[11px] font-bold tracking-tight text-emerald-300">
          PunarNova
        </div>
        <p className="mt-0.5 text-[8px] text-emerald-400/70">
          Reuse More. Waste Less.
        </p>
        <div className="mt-4 space-y-1.5 text-[9px] text-zinc-300">
          <div className="rounded bg-emerald-500/15 px-2 py-1 text-emerald-200">
            Marketplace
          </div>
          <div className="px-2 py-1 text-zinc-400">Textbooks</div>
          <div className="px-2 py-1 text-zinc-400">Calculators</div>
          <div className="px-2 py-1 text-zinc-400">Electronics</div>
        </div>
      </div>

      {/* Main Campus Grid */}
      <div className="flex-1 p-3.5">
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-zinc-100">
            Campus Listings
          </span>
          <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9px] text-emerald-300">
            Supabase Auth
          </span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <BookOpen className="h-4 w-4 text-emerald-400" />
            <p className="mt-1.5 text-[10px] font-medium">Engineering Books</p>
            <p className="text-[9px] text-zinc-400">Pre-owned • Verified</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2">
            <Calculator className="h-4 w-4 text-emerald-400" />
            <p className="mt-1.5 text-[10px] font-medium">Scientific Calc</p>
            <p className="text-[9px] text-zinc-400">Campus Swap</p>
          </div>
          <div className="col-span-2 flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[9px]">
            <span className="inline-flex items-center gap-1.5 text-emerald-200">
              <ShoppingBag className="h-3 w-3" /> Student-Focused Reuse
            </span>
            <span className="text-emerald-300">Next.js</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinTrackPreview() {
  return (
    <div className="min-h-[210px] bg-gradient-to-br from-[#0B111E] to-[#0E1729] p-4 text-left text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500/20 text-sky-400">
            <Wallet className="h-3.5 w-3.5" />
          </div>
          <span className="text-xs font-semibold">FinTrack</span>
        </div>
        <span className="rounded bg-sky-500/15 px-2 py-0.5 text-[9px] text-sky-300">
          Finance Manager
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2.5">
        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between text-[9px] text-zinc-400">
            <span>Collections</span>
            <LineChart className="h-3.5 w-3.5 text-sky-400" />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-zinc-100">
            Business Growth
          </p>
          <div className="mt-2 flex items-end gap-1">
            {[35, 55, 45, 72, 65, 88].map((h, i) => (
              <span
                key={i}
                className="w-2 rounded-t bg-sky-400/75"
                style={{ height: `${Math.round(h / 3.5)}px` }}
              />
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between text-[9px] text-zinc-400">
            <span>Customers</span>
            <Users className="h-3.5 w-3.5 text-sky-400" />
          </div>
          <p className="mt-1.5 text-xs font-semibold text-zinc-100">
            Account Tracking
          </p>
          <div className="mt-2 space-y-1 text-[9px] text-zinc-400">
            <div className="h-2 w-full rounded bg-white/10" />
            <div className="h-2 w-4/5 rounded bg-white/10" />
            <div className="h-2 w-3/5 rounded bg-sky-400/30" />
          </div>
        </div>
      </div>
    </div>
  );
}

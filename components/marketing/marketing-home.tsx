import Image from "next/image";
import Link from "next/link";
import {
  BellRing,
  Bot,
  ChartNoAxesCombined,
  FileText,
  RadioTower,
  ShieldCheck,
  Sparkles,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MarketingAssetUrls } from "@/lib/marketing/assets";

const productModules: Array<{
  description: string;
  href: string;
  icon: LucideIcon;
  title: string;
}> = [
  {
    description: "Track health score, traffic KPIs, active alerts, and recent AI signals.",
    href: "/dashboard",
    icon: ChartNoAxesCombined,
    title: "Operations Overview",
  },
  {
    description: "Manage node inventory, vendor coverage, and slice-level operational status.",
    href: "/nodes",
    icon: RadioTower,
    title: "Node Inventory",
  },
  {
    description: "Prioritize incidents by severity, threshold breach, and resolution state.",
    href: "/alerts",
    icon: BellRing,
    title: "Alert Center",
  },
  {
    description: "Run predefined telecom validation cases and persist auditable outcomes.",
    href: "/tests",
    icon: Waypoints,
    title: "Test Runner",
  },
  {
    description: "Review explainable AI summaries with likely causes and operator guidance.",
    href: "/analysis",
    icon: Bot,
    title: "AI Analysis",
  },
  {
    description: "Combine metrics, alerts, tests, and findings into a single handoff view.",
    href: "/reports",
    icon: FileText,
    title: "Operational Reports",
  },
];

const signalCards = [
  {
    label: "Network health coverage",
    value: "Latency, jitter, throughput, packet loss",
  },
  {
    label: "Operational workflow",
    value: "Alert triage, test execution, AI-guided analysis",
  },
  {
    label: "Persistence model",
    value: "Supabase auth, node data, alerts, cases, results, reports",
  },
];

const workflowSteps = [
  "Ingest node metrics and map them to slices, vendors, and current operating status.",
  "Raise threshold-driven alerts with severity and explicit node-to-metric linkage.",
  "Run predefined telecom tests and persist pass or fail evidence with timestamps.",
  "Generate AI summaries grounded in metrics, incidents, and recent execution history.",
];

type MarketingHomeProps = {
  assets: MarketingAssetUrls;
};

export function MarketingHome({ assets }: MarketingHomeProps) {
  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(circle_at_top,rgba(12,95,122,0.18),transparent_45%)]" />
      <div className="pointer-events-none absolute right-[-8rem] top-40 size-72 rounded-full bg-[#c94f3d]/12 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-[-5rem] size-80 rounded-full bg-primary/12 blur-3xl" />

      <div className="mx-auto flex w-full max-w-[1460px] flex-col gap-8 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <Card className="border-border/60 bg-card/92 shadow-[0_28px_90px_-58px_rgba(8,23,34,0.9)] backdrop-blur">
          <CardContent className="flex flex-col gap-6 px-5 py-4 sm:px-6 lg:px-8">
            <header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/12 text-primary">
                  <RadioTower className="size-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                    NetPulse AI
                  </p>
                  <p className="text-lg font-semibold text-foreground">
                    Telecom operations command center
                  </p>
                </div>
              </div>
              <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <LandingNavLink href="#product">Product</LandingNavLink>
                <LandingNavLink href="#workflow">Workflow</LandingNavLink>
                <LandingNavLink href="#modules">Modules</LandingNavLink>
                <Button asChild size="sm" variant="outline">
                  <Link href="/signin">Sign in</Link>
                </Button>
                <Button asChild size="sm">
                  <Link href="/signup">Start free</Link>
                </Button>
              </nav>
            </header>

            <section className="grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center">
              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Badge className="bg-primary/12 text-primary hover:bg-primary/12">
                    5G monitoring SaaS
                  </Badge>
                  <Badge
                    className="border border-[#0d2330]/10 bg-[#0d2330] text-[#edf6fa]"
                    variant="outline"
                  >
                    Built for dashboard operators
                  </Badge>
                </div>

                <div className="space-y-4">
                  <p className="text-sm font-medium uppercase tracking-[0.28em] text-muted-foreground">
                    Monitoring. Alerting. Testing. Analysis.
                  </p>
                  <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl">
                    A production-style telecom landing page for a product that
                    already feels operational.
                  </h1>
                  <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                    NetPulse AI gives NOC and performance teams one surface for
                    node visibility, threshold-driven incidents, predefined test
                    execution, and explainable AI-assisted diagnostics across
                    their 5G estate.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Button asChild size="lg">
                    <Link href="/signup">Create workspace</Link>
                  </Button>
                  <Button asChild size="lg" variant="outline">
                    <Link href="/dashboard">View product modules</Link>
                  </Button>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  {signalCards.map((item) => (
                    <SignalCard key={item.label} label={item.label} value={item.value} />
                  ))}
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-x-8 bottom-[-1.5rem] h-16 rounded-full bg-primary/18 blur-2xl" />
                <Card className="relative overflow-hidden border-[#0d2330]/12 bg-[#081722] text-white shadow-[0_34px_90px_-45px_rgba(8,23,34,0.92)]">
                  <CardContent className="space-y-4 p-4 sm:p-5">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[1.5rem] border border-white/10 bg-white/[0.04] px-4 py-3">
                      <div>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                          Live workspace
                        </p>
                        <p className="mt-1 text-sm font-medium text-slate-100">
                          Operator console with persistent telemetry context
                        </p>
                      </div>
                      <Badge className="bg-[#12364a] text-[#f3fbff]">Protected routes</Badge>
                    </div>

                    <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0f2431]">
                      <Image
                        alt="NetPulse AI dashboard overview showing telecom health metrics and operational panels."
                        className="h-auto w-full object-cover"
                        height={900}
                        priority
                        sizes="(min-width: 1024px) 42vw, 100vw"
                        src={assets.hero}
                        width={1400}
                      />
                    </div>

                    <div className="grid gap-3 sm:grid-cols-2">
                      <OverlayMetric
                        title="Alert-linked diagnostics"
                        value="Threshold breach context is preserved across triage and analysis."
                      />
                      <OverlayMetric
                        title="Predefined execution flow"
                        value="Tests remain auditable with node mapping, status, summary, and timestamp."
                      />
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>
          </CardContent>
        </Card>

        <section
          className="grid gap-6 lg:grid-cols-[minmax(0,0.94fr)_minmax(0,1.06fr)]"
          id="product"
        >
          <VisualStory
            assetUrl={assets.operations}
            badge="Operator visibility"
            description="Move from broad network posture to module-level action without losing node, slice, or incident context."
            title="Surface the operational picture before users drill into individual modules."
          />

          <Card className="border-border/60 bg-card/92">
            <CardContent className="flex h-full flex-col justify-between gap-8 p-6 lg:p-8">
              <div className="space-y-4">
                <Badge variant="secondary">Product direction</Badge>
                <div className="space-y-3">
                  <h2 className="text-3xl font-semibold tracking-tight">
                    Built like a believable telecom SaaS, not a generic CRUD shell.
                  </h2>
                  <p className="text-sm leading-7 text-muted-foreground sm:text-base">
                    The homepage now explains the actual product flow: monitor
                    nodes, react to alerts, run predefined checks, review AI
                    findings, and consolidate the outcome into operational
                    reporting.
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <CapabilityCard
                  description="Auth-protected product area with dashboard-first navigation."
                  icon={ShieldCheck}
                  title="Operator-ready access"
                />
                <CapabilityCard
                  description="Images can come from your S3 bucket without changing page code."
                  icon={Sparkles}
                  title="Asset-ready presentation"
                />
              </div>
            </CardContent>
          </Card>
        </section>

        <section className="grid gap-6 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]" id="workflow">
          <Card className="border-border/60 bg-card/92">
            <CardContent className="space-y-6 p-6 lg:p-8">
              <div className="space-y-3">
                <Badge variant="secondary">Operational workflow</Badge>
                <h2 className="text-3xl font-semibold tracking-tight">
                  The product narrative matches the user journey inside the app.
                </h2>
                <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
                  Each module contributes to one explainable flow rather than
                  isolated screens. The landing page now sets that expectation
                  before a user signs in.
                </p>
              </div>

              <div className="grid gap-3">
                {workflowSteps.map((step, index) => (
                  <div
                    className="flex items-start gap-4 rounded-[1.5rem] border border-border/70 bg-background/70 px-4 py-4"
                    key={step}
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-2xl bg-primary/12 text-sm font-semibold text-primary">
                      0{index + 1}
                    </div>
                    <p className="text-sm leading-6 text-muted-foreground">{step}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <VisualStory
            assetUrl={assets.workflow}
            badge="Execution path"
            description="From telemetry and alerting through testing, analysis, and final reporting."
            title="Show how monitoring data turns into action and decision support."
          />
        </section>

        <section className="space-y-5" id="modules">
          <div className="space-y-3">
            <Badge variant="secondary">Platform modules</Badge>
            <h2 className="text-3xl font-semibold tracking-tight">
              Every major page is visible from the first screen.
            </h2>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground sm:text-base">
              This layout gives the homepage immediate product depth without
              drifting into enterprise over-claiming or generic marketing copy.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {productModules.map((module) => (
              <ModuleCard key={module.href} {...module} />
            ))}
          </div>
        </section>

        <Card className="overflow-hidden border-[#0d2330]/12 bg-[#081722] text-white shadow-[0_34px_90px_-58px_rgba(8,23,34,0.96)]">
          <CardContent className="grid gap-5 p-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:p-8">
            <div className="space-y-3">
              <Badge className="bg-white/10 text-white hover:bg-white/10">Ready to wire S3 assets</Badge>
              <h2 className="text-3xl font-semibold tracking-tight">
                Keep the new page structure and swap in bucket-hosted marketing images whenever you want.
              </h2>
              <p className="max-w-3xl text-sm leading-7 text-slate-300 sm:text-base">
                The homepage already supports environment-based asset URLs, so
                your current local illustrations can be replaced with real
                hosted visuals without another component rewrite.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button asChild size="lg">
                <Link href="/signup">Create account</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/signin">Open console</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

function LandingNavLink({ children, href }: { children: string; href: string }) {
  return (
    <Link
      className="rounded-full px-3 py-2 transition-colors hover:bg-background/70 hover:text-foreground"
      href={href}
    >
      {children}
    </Link>
  );
}

function SignalCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-border/70 bg-background/72 px-4 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        {label}
      </p>
      <p className="mt-2 text-sm font-medium leading-6 text-foreground">{value}</p>
    </div>
  );
}

function OverlayMetric({ title, value }: { title: string; value: string }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-4">
      <p className="text-sm font-medium text-slate-100">{title}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{value}</p>
    </div>
  );
}

function VisualStory({
  assetUrl,
  badge,
  description,
  title,
}: {
  assetUrl: string;
  badge: string;
  description: string;
  title: string;
}) {
  return (
    <Card className="overflow-hidden border-border/60 bg-card/92">
      <CardContent className="space-y-5 p-5 lg:p-6">
        <div className="space-y-3">
          <Badge variant="secondary">{badge}</Badge>
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>
          </div>
        </div>
        <div className="overflow-hidden rounded-[1.75rem] border border-border/70 bg-[#0f2431]">
          <Image
            alt={title}
            className="h-auto w-full object-cover"
            height={900}
            sizes="(min-width: 1024px) 46vw, 100vw"
            src={assetUrl}
            width={1400}
          />
        </div>
      </CardContent>
    </Card>
  );
}

function CapabilityCard({
  description,
  icon: Icon,
  title,
}: {
  description: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-border/70 bg-background/70 p-4">
      <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/12 text-primary">
        <Icon className="size-4" />
      </div>
      <p className="mt-4 text-base font-semibold text-foreground">{title}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{description}</p>
    </div>
  );
}

function ModuleCard({
  description,
  href,
  icon: Icon,
  title,
}: {
  description: string;
  href: string;
  icon: LucideIcon;
  title: string;
}) {
  return (
    <Card className="border-border/60 bg-card/92 transition-transform duration-200 hover:-translate-y-0.5">
      <CardHeader className="gap-4">
        <div className="flex size-11 items-center justify-center rounded-2xl border border-primary/20 bg-primary/12 text-primary">
          <Icon className="size-5" />
        </div>
        <div className="space-y-2">
          <CardTitle className="text-lg">{title}</CardTitle>
          <p className="text-sm leading-6 text-muted-foreground">{description}</p>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <Button asChild variant="outline">
          <Link href={href}>Open module</Link>
        </Button>
      </CardContent>
    </Card>
  );
}

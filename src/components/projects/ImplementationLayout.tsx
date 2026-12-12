import { Award, ShieldAlert, Users } from "lucide-react";
import { Band, Wrap } from "@/components/ui/sheet-marks";
import type { Project } from "@/data/projects";
import { CaseAction, CaseHeader, CaseNav, CaseSection, Metrics } from "./CaseParts";
import { PdfViewer } from "./PdfViewer";

const AU_CLASS_URL =
  "https://www.autodesk.com/autodesk-university/class/DLFs-Journey-Toward-Smarter-Faster-Sharper-Construction-Delivery-Across-a-50-Million-Square-Foot-Portfolio-2025";

const DASHBOARDS = [
  {
    code: "T1 · Project productivity",
    title: "Macro progress dashboards",
    dot: "bg-pub",
    text: "Integrates raw schedule progress with material log indexes. Tracks progress rates across concrete pouring, masonry, and structural framing against schedule benchmarks.",
  },
  {
    code: "T2 · Labor efficiency",
    title: "Manpower allocations and KPIs",
    dot: "bg-art",
    text: "Correlates sub-contractor headcounts directly to daily output parameters. Visualizes labor burn-rates, output factors (sq ft/man-day), and flags cost anomalies dynamically.",
  },
  {
    code: "T3 · Activity forecasting",
    title: "Predictive trend lines",
    dot: "bg-note",
    text: "Runs DAX moving-averages and variance measures to forecast project completion dates. Enables site managers to run sandbox recovery scenarios directly in the browser.",
  },
];

export function ImplementationLayout({ project }: { project: Project }) {
  return (
    <>
      <CaseHeader
        project={project}
        kindLabel="Implementation study"
        actions={
          project.liveUrl ? (
            <CaseAction href={project.liveUrl}>View case platform</CaseAction>
          ) : null
        }
      />

      <Band>
        <Wrap className="space-y-14 lg:space-y-20">
          <CaseSection letter="A" title="Operational impact">
            <Metrics metrics={project.impactMetrics} columns="three" />
          </CaseSection>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <CaseSection letter="B1" title="The challenge">
              <p className="m-0 font-serif text-[1.2rem] leading-[1.7] text-[#25231f]">
                {project.challenge}
              </p>
            </CaseSection>
            <CaseSection letter="B2" title="Rollout and transformation">
              <p className="m-0 font-serif text-[1.2rem] leading-[1.7] text-[#25231f]">
                {project.impactNarrative}
              </p>
            </CaseSection>
          </div>

          {project.id === "dlf-acc-implementation" && project.presentationUrl && (
            <CaseSection letter="C" title="Strategic showcase">
              <div className="space-y-6">
                <div className="flex flex-col gap-4 border border-pub bg-pub-tint p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="m-0 flex items-center gap-2 font-serif text-[1.3rem] font-normal">
                      <Award className="size-5 shrink-0 text-pub" aria-hidden="true" />
                      Autodesk University 2025 contribution
                    </h3>
                    <p className="mt-2 mb-0 max-w-2xl text-[0.98rem] leading-[1.55] text-ink-2">
                      Coordinated directly with the GM of Tech Transformation to co-lead this
                      rollout. The results, workflows, and contributions were presented at the
                      Autodesk University 2025 global conference.
                    </p>
                  </div>
                  <CaseAction href={AU_CLASS_URL}>AU 2025 class recording</CaseAction>
                </div>
                <PdfViewer
                  url={project.presentationUrl}
                  title={project.title}
                  projectId={project.id}
                />
              </div>
            </CaseSection>
          )}

          {project.id === "experion-implementation" && (
            <CaseSection letter="C" title="Dashboard suite breakdown">
              <p className="mt-0 mb-6 max-w-3xl text-[1.02rem] leading-[1.55] text-ink-2">
                A high-level tracking matrix developed for an enterprise construction client,
                monitoring structural workflows, labor constraints, and future forecasts across
                active workspaces.
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {DASHBOARDS.map((d) => (
                  <article key={d.code} className="border border-ink p-5">
                    <div className="flex items-center gap-2">
                      <span className={`size-2 rounded-full ${d.dot}`} aria-hidden="true" />
                      <span className="label">{d.code}</span>
                    </div>
                    <h3 className="mt-3 mb-2 font-serif text-[1.3rem] font-normal leading-[1.2]">
                      {d.title}
                    </h3>
                    <p className="m-0 text-[0.98rem] leading-[1.55] text-ink-2">{d.text}</p>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-4 border-t border-ink pt-6 md:flex-row md:items-center md:justify-between">
                <p className="m-0 flex items-center gap-3 text-[0.95rem] text-ink-2">
                  <Users className="size-5 shrink-0" aria-hidden="true" />
                  Direct coordination: enterprise project controls director and lead engineers
                </p>
                <p className="m-0 flex items-center gap-2 border border-alert px-3.5 py-2 font-mono text-[0.72rem] uppercase tracking-[0.08em] text-alert">
                  <ShieldAlert className="size-4 shrink-0" aria-hidden="true" />
                  Compliance: enforced via NDA-compliant aggregation
                </p>
              </div>
            </CaseSection>
          )}
        </Wrap>
      </Band>

      <CaseNav projectId={project.id} />
    </>
  );
}

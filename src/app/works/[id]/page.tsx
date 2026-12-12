import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  CaseAction,
  CaseHeader,
  CaseNav,
  CaseSection,
  Metrics,
} from "@/components/projects/CaseParts";
import { ImplementationLayout } from "@/components/projects/ImplementationLayout";
import { LinkedInEmbed } from "@/components/projects/LinkedInEmbed";
import { PdfViewer } from "@/components/projects/PdfViewer";
import { SystemMicroDiagram } from "@/components/projects/SystemMicroDiagram";
import { Band, Wrap } from "@/components/ui/sheet-marks";
import { getProjectById, projects } from "@/data/projects";

const DIAGRAM_VARIANT_MAP: Record<string, "4d-sim" | "powerbi" | "fsm" | "whatsapp" | "broker"> = {
  "planned-vs-actual-4d": "4d-sim",
  "powerbi-4d-viewer": "powerbi",
  "document-stamping": "fsm",
  "whatsapp-chatbots": "whatsapp",
  "notification-broker": "broker",
};

// ── Static generation ─────────────────────────────────────────────────────────

export function generateStaticParams() {
  return projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return { title: "Not Found" };

  return {
    title: project.title,
    description: project.subtitle,
    openGraph: {
      title: `${project.title} | Shreyas Agarwal`,
      description: project.subtitle,
    },
  };
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default async function CaseStudyPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) notFound();

  if (project.type === "implementation") {
    return <ImplementationLayout project={project} />;
  }

  const diagramVariant = DIAGRAM_VARIANT_MAP[project.id] ?? "broker";

  return (
    <>
      <CaseHeader
        project={project}
        kindLabel="Technical study"
        actions={
          <>
            {project.liveUrl && <CaseAction href={project.liveUrl}>Launch live sandbox</CaseAction>}
            {project.presentationUrl && (
              <CaseAction href={project.presentationUrl}>View presentation</CaseAction>
            )}
          </>
        }
      />

      <Band>
        <Wrap>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: the evidence */}
            <div className="min-w-0 space-y-8">
              {project.linkedinEmbedId || project.backupVideoPath ? (
                <LinkedInEmbed
                  embedId={project.linkedinEmbedId}
                  backupVideoPath={project.backupVideoPath}
                  title={project.title}
                />
              ) : project.imagePath ? (
                <div className="relative aspect-video w-full overflow-hidden border border-ink bg-paper-2">
                  <Image
                    src={project.imagePath}
                    alt={project.title}
                    fill
                    sizes="(min-width: 1100px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-video w-full items-center justify-center border border-dashed border-[#8a857a] bg-paper-2">
                  <span className="label">Media to come</span>
                </div>
              )}

              {project.solutionCode && (
                <figure className="m-0 border border-ink bg-paper p-4">
                  <figcaption className="label mb-3">System topology</figcaption>
                  <SystemMicroDiagram
                    variant={diagramVariant}
                    className="w-full"
                    style={{ height: "180px" }}
                  />
                </figure>
              )}
            </div>

            {/* Right: the spec sheet */}
            <div className="min-w-0 space-y-12">
              <CaseSection letter="A" title="Business impact">
                <Metrics metrics={project.impactMetrics} columns="two" />
                <p className="mt-5 mb-0 text-[1.02rem] leading-[1.6] text-ink-2">
                  {project.impactNarrative}
                </p>
              </CaseSection>

              <CaseSection letter="B" title="Core challenge">
                <p className="m-0 font-serif text-[1.2rem] leading-[1.7] text-[#25231f]">
                  {project.challenge}
                </p>
              </CaseSection>

              {project.solutionCode && (
                <CaseSection letter="C" title="Implementation">
                  <div className="border border-ink">
                    <div className="border-b border-ink bg-paper-2 px-4 py-2.5">
                      <span className="label">NDA-compliant pseudocode</span>
                    </div>
                    <pre className="m-0 max-h-96 overflow-auto bg-paper p-5 font-mono text-[0.78rem] leading-[1.6] text-ink">
                      <code>{project.solutionCode}</code>
                    </pre>
                  </div>
                </CaseSection>
              )}
            </div>
          </div>

          {project.presentationUrl && (
            <CaseSection letter="D" title="Technical slides" className="mt-14 lg:mt-20">
              <PdfViewer
                url={project.presentationUrl}
                title={project.title}
                projectId={project.id}
              />
            </CaseSection>
          )}
        </Wrap>
      </Band>

      <CaseNav projectId={project.id} />
    </>
  );
}

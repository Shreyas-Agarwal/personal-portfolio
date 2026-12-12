import { Band, Label, SectionRule, Wrap } from "@/components/ui/sheet-marks";
import { ArticleCard } from "./ArticleCard";
import { Ai1Narrow, Ai1Wide, Ai2Narrow, Ai2Wide, Ai3Narrow, Ai3Wide } from "./figures";

export function AiSection() {
  return (
    <Band id="ai" className="pt-8 sm:pt-8 lg:pt-8">
      <Wrap>
        <SectionRule />
        <div className="mb-[2.2rem] max-w-[46rem] lg:mb-12">
          <Label>AI in products</Label>
          <h2 className="mt-[0.8rem] mb-0 font-serif text-[2rem] font-normal leading-[1.1] tracking-[-0.01em] sm:text-[2.2rem] lg:text-[2.6rem]">
            The interesting part isn’t adding a model. It’s deciding what an agent is allowed to do.
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-8 sm:gap-[2.4rem] lg:grid-cols-2 lg:gap-12">
          <ArticleCard
            id="a01"
            sheet="Sheet A-01 · AI in products"
            chip={{ label: "In use", tone: "live" }}
            title="An agent that builds dashboards, with a person at the gate"
            body="Pulse exposes dashboard and pipeline authoring as tools an agent can call. The agent has to read the authoring guide first, its specs are checked against the real data schemas before anything runs, and the draft is previewed on sample data. Nothing is stored until a person approves."
            metric={{
              headline: (
                <>
                  Hours or days <span className="hl">to minutes</span>
                </>
              ),
              caption: "Building a dashboard, by hand vs with the agent · est.",
            }}
            figure={{
              wide: <Ai1Wide className="w-full" />,
              narrow: <Ai1Narrow className="w-full" />,
              caption: "Fig. 4 · The contract between an agent and the system",
            }}
          />
          <ArticleCard
            id="a02"
            sheet="Sheet A-02 · AI in products"
            chip={{ label: "Demo ready", tone: "demo" }}
            title="The page exposes its own tools"
            body="Quant registers its actions as tools through WebMCP, so an agent works the screen the user already has open. AI features are bring-your-own: clients link their own AI accounts, so client data stays with them."
            figure={{
              wide: <Ai2Wide className="w-full" />,
              narrow: <Ai2Narrow className="w-full" />,
              caption: "Fig. 5 · Same screen, their own AI",
            }}
          />
        </div>
      </Wrap>
    </Band>
  );
}

export function DeliveredSection() {
  return (
    <Band className="pt-8 sm:pt-8 lg:pt-8">
      <Wrap>
        <SectionRule />
        <div className="grid grid-cols-1 gap-8 sm:gap-[2.4rem] lg:grid-cols-2 lg:gap-12">
          <ArticleCard
            id="d03"
            sheet="Sheet D-03 · Data engineering"
            chip={{ label: "Delivered" }}
            title="Model quantities to SAP, with a person approving"
            body="For a large construction contractor. Quantities are pulled from the model, mapped to the client’s SAP BOQ codes, and written to a validation workbook the client approves before anything reaches SAP. The final push into SAP stays manual in this phase, so a person is always in the loop."
            metric={{
              headline: (
                <>
                  A day <span className="hl">to minutes</span>
                </>
              ),
              caption: "Re-keying replaced by review · manual entry runs near 2% errors · est.",
            }}
          />
          <ArticleCard
            id="p02"
            sheet="Sheet P-02 · Product & platform"
            chip={{ label: "Live", tone: "live" }}
            title="One identity across web, iframe and desktop add-in"
            body="Sign-in that works in the web app, inside embedded iframes and in desktop connectors such as Revit. Built on better-auth, with device-code and loopback PKCE flows where a normal browser sign-in does not fit."
            figure={{
              wide: <Ai3Wide className="w-full" />,
              narrow: <Ai3Narrow className="w-full" />,
              caption: "Fig. 6 · Many doors, one identity",
            }}
          />
        </div>
      </Wrap>
    </Band>
  );
}

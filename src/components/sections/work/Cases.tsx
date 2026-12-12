import { Chip } from "@/components/ui/sheet-marks";
import { CaseSheet } from "./CaseSheet";
import { Case1Narrow, Case1Wide, Case2Narrow, Case2Wide, Case3Narrow, Case3Wide } from "./figures";

const ROLE = "Architect and lead engineer";

export function Cases() {
  return (
    <>
      <CaseSheet
        id="d01"
        first
        sheet="Sheet D-01 · Data engineering"
        title="The pipeline that runs where the data lives"
        facts={[
          {
            label: "Client",
            value: (
              <>
                A large construction developer, see{" "}
                <a href="#c01" className="whitespace-nowrap border-b border-ink">
                  C-01
                </a>
              </>
            ),
          },
          { label: "Setting", value: "On-prem, Windows" },
          { label: "Role", value: ROLE },
          { label: "Status", value: <Chip tone="live">In production</Chip> },
        ]}
        rows={[
          {
            label: "Situation",
            marker: "node",
            body: "Dashboards took hours to load, on a 3 GB extract.",
          },
          {
            label: "Constraint",
            marker: "node",
            body: "Administrator access once, on a Windows machine on site, yet the pipeline had to keep upgrading itself.",
          },
          {
            label: "Decision",
            marker: "gate",
            body: "An always-on host supervises the engine. Engines install side by side and roll back. Stages hand off through a ledger, so a crash never means a re-download.",
          },
          {
            label: "Result",
            marker: "signal",
            body: (
              <>
                <span className="hl">98% less data</span>, loads in seconds, data about an hour old.
              </>
            ),
          },
          {
            label: "Not built",
            marker: "not-built",
            muted: true,
            body: "Incremental processing. Designed, then deferred until the need is real.",
          },
        ]}
        figure={{
          wide: <Case1Wide className="w-full" />,
          narrow: <Case1Narrow className="w-full" />,
          caption: "Fig. 1 · Installed once, upgraded for good",
        }}
      />

      <CaseSheet
        id="d02"
        sheet="Sheet D-02 · Data engineering"
        title="Move the query to the data"
        facts={[
          { label: "Product", value: "Pulse, analytics" },
          { label: "Setting", value: "In the browser tab" },
          { label: "Role", value: ROLE },
          { label: "Status", value: <Chip tone="live">In production</Chip> },
        ]}
        rows={[
          {
            label: "Situation",
            marker: "node",
            body: "Dashboards took 30 seconds or more to load and settle.",
          },
          {
            label: "Constraint",
            marker: "node",
            body: "Everything has to live inside one browser tab: memory, storage and compute.",
          },
          {
            label: "Decision",
            marker: "gate",
            body: "Download the dataset once, keep it in the browser’s own storage, and run every query beside it with DuckDB compiled to WebAssembly.",
          },
          {
            label: "Result",
            marker: "signal",
            body: (
              <>
                From 30 seconds or more to <span className="hl">3–5 seconds</span>, in production.
              </>
            ),
          },
          {
            label: "Not built",
            marker: "not-built",
            muted: true,
            body: "Sync, collaboration and multi-tab coordination. The design record lists them as non-goals.",
          },
        ]}
        figure={{
          wide: <Case2Wide className="w-full" />,
          narrow: <Case2Narrow className="w-full" />,
          caption: "Fig. 2 · The server is asked once",
        }}
      />

      <CaseSheet
        id="p01"
        sheet="Sheet P-01 · Product & platform"
        title="A quantity list that remembers every version"
        facts={[
          { label: "Product", value: "Quant and Track" },
          { label: "Setting", value: "Web, one shared backend" },
          { label: "Role", value: "Architect and technical product lead" },
          { label: "Status", value: <Chip>In client pilots</Chip> },
        ]}
        rows={[
          {
            label: "Situation",
            marker: "node",
            body: "Bills of quantities arrive as Excel, get revised, and are edited by several people.",
          },
          {
            label: "Constraint",
            marker: "node",
            body: "Any past result has to be reproducible exactly, long after the model, the list and the editors have moved on.",
          },
          {
            label: "Decision",
            marker: "gate",
            body: "Every import is a new immutable version. Rows keep their identity across versions through a stored hash. Edits use optimistic locking with a soft lock on top, and every change lands in an append-only log.",
          },
          {
            label: "Result",
            marker: "signal",
            body: (
              <>
                Quantities that can be <span className="hl">replayed exactly</span>, running with
                pilot clients now.
              </>
            ),
          },
          {
            label: "Not built",
            marker: "not-built",
            muted: true,
            body: "Money. This stage reconciles quantities only; cost comes later.",
          },
        ]}
        figure={{
          wide: <Case3Wide className="w-full" />,
          narrow: <Case3Narrow className="w-full" />,
          caption: "Fig. 3 · Rows keep their identity across versions",
        }}
      />
    </>
  );
}

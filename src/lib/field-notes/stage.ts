import type { FieldNote, FieldNoteStage } from "./types";

/** A note that points at a publication has grown into it; otherwise its own `stage`, else a seed. */
export function getNoteStage(
  note: Pick<FieldNote, "relatedPublication" | "stage">,
): FieldNoteStage {
  if (note.relatedPublication) return "grown";
  return note.stage ?? "seed";
}

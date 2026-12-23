import { type Diagram } from "./draw";
import { label } from "./shared/figure";
import { big } from "./shared/shop";
import { note, staff } from "./shared/staff";

/** Harmonics 2 to 6, as bugle music writes them and as a B-flat bugle sounds. */
const NOTES = [
  ["C4", "B♭"],
  ["G4", "F"],
  ["C5", "B♭"],
  ["E5", "D"],
  ["G5", "F"],
] as const;

function notes(): Diagram {
  const top = 90;
  const x = (i: number) => 440 + i * 200;
  const body =
    staff(200, 1370, top) +
    NOTES.map(
      ([written, sounds], i) =>
        note(x(i), written, 4, top) +
        big(x(i), 420, written[0]!, "middle", 66) +
        big(x(i), 520, sounds, "middle", 66),
    ).join("") +
    label(40, 418, "Written", 52, "start") +
    label(40, 518, "Sounds", 52, "start") +
    label(x(0), 610, "Low", 52) +
    label(x(4), 610, "High", 52);
  return { width: 1420, height: 650, body };
}

export const diagrams = { "five-bugle-notes": notes };

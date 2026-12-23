import { ARROW, INK, type Diagram } from "./draw";
import { arrow, big, box, circle, shape, stroke } from "./shared/shop";

const head = (x: number, y: number, turn: number) =>
  `<path d="M-20 -21 L22 0 L-20 21 Z" fill="${ARROW}" transform="translate(${x} ${y}) rotate(${turn})"/>`;
const live = (d: string) => stroke(d, 10, ARROW);
const node = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${INK}"/>`;

/** One loop with an LED and a buzzer side by side, over its energy chain. */
function ledAndBuzzer(): Diagram {
  const chain = (x: number, w: number, a: string, b: string, fill: string) =>
    box(x, 700, w, 150, fill, 16) +
    big(x + w / 2, 765, a) +
    big(x + w / 2, 822, b, "middle", 46);
  return {
    width: 1600,
    height: 890,
    body:
      live("M200 296 V110 H420") +
      live("M420 110 L560 110") +
      live("M560 110 H1240 V270") +
      live("M860 110 V170 M860 290 V350 M860 420 V530") +
      live("M1240 370 V530 H200 V324") +
      head(300, 110, 0) +
      head(700, 110, 0) +
      head(1060, 110, 0) +
      head(860, 480, 90) +
      head(1240, 460, 90) +
      head(520, 530, 180) +
      circle(420, 110, 13, "#fff") +
      circle(560, 110, 13, "#fff") +
      big(490, 60, "Switch, closed") +
      // battery, + on top
      stroke("M140 296 H260", 9) +
      stroke("M168 324 H232", 19) +
      big(120, 284, "+") +
      big(120, 366, "−") +
      big(285, 330, "Battery", "start") +
      // resistor then LED
      stroke(
        "M860 170 L832 180 L888 200 L832 220 L888 240 L832 260 L888 280 L860 290",
        8,
        ARROW,
      ) +
      big(815, 245, "Resistor", "end") +
      shape("M820 350 H900 L860 418 Z", "#ffd93b", 7) +
      stroke("M818 420 H902", 9) +
      stroke("M914 370 l40 -26 M914 404 l40 -26", 7) +
      big(815, 405, "LED", "end") +
      node(860, 110) +
      node(860, 530) +
      box(1170, 270, 140, 100, "#dfe6d3", 16) +
      circle(1240, 320, 26, INK) +
      stroke("M1334 290 q22 30 0 60 M1362 272 q36 48 0 96", 7) +
      big(1410, 340, "Buzzer", "start", 46) +
      chain(40, 330, "Chemical", "battery", "#f3dfa8") +
      arrow(390, 775, 480, 775) +
      chain(500, 330, "Electrical", "wires", "#f7c9b6") +
      arrow(850, 775, 940, 775) +
      chain(960, 260, "Light", "LED", "#fff0a8") +
      big(1245, 790, "+", "middle", 60) +
      chain(1270, 260, "Sound", "buzzer", "#cfe0ee"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "led-buzzer-energy-chain": ledAndBuzzer,
};

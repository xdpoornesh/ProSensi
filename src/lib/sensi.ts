export type Game = "ff" | "bgmi";
export type Style = "fast" | "balanced" | "precise";
type Row = [label: string, base: number, max: number];

// Our own starting values, not tested or official. Tune them with player feedback.
const ROWS: Record<Game, Row[]> = {
  ff: [["General", 170, 200], ["Red dot", 164, 200], ["2x scope", 150, 200],
       ["4x scope", 138, 200], ["Sniper scope", 80, 200], ["Free look", 130, 200]],
  bgmi: [["Camera, no scope", 110, 300], ["Camera, red dot", 55, 300], ["ADS, no scope", 100, 300],
         ["ADS, red dot", 55, 300], ["Gyro, no scope", 300, 400], ["Gyro, red dot", 300, 400]],
};

export function generate(game: Game, inches: number, hz: number, style: Style) {
  const size = (6.5 - Math.min(inches, 8)) * 4;
  const speed = { fast: 8, balanced: 0, precise: -8 }[style];
  const smooth = hz >= 144 ? 8 : hz >= 120 ? 6 : hz >= 90 ? 3 : 0;
  const factor = 1 + (size + speed + smooth) / 170;
  return ROWS[game].map(([label, base, max]) => ({
    label, max, value: Math.max(1, Math.min(max, Math.round(base * factor))),
  }));
}

// Icons for what a venue's products and rentals offer: a shop's goods (candles,
// scent, weight), a stay's rooms (door, stairs, lift, sofa, washer, coffee) and a
// gym's gear (hold, carabiner, shoe, dumbbell, lockers). Tavilio's feature picker
// offers them next to core's set.
import { circle, dot, line, rect, rounded } from "./primitives.mjs";

const sq = (s) => s.cap === "square";
const fil = (s, k = 1) => Math.max(s.corner * k, 0.3);
const past = (a, b, by = 1.5) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  const r2 = (n) => +n.toFixed(2);
  return line([r2(a[0] - (dx / l) * by), r2(a[1] - (dy / l) * by)], [r2(b[0] + (dx / l) * by), r2(b[1] + (dy / l) * by)]);
};
const knockLine = (a, b) => ({ d: line(a, b), knock: true, cut: past(a, b) });
const kdots = (pts, s) => ({ d: pts.map((p) => dot(p, sq(s))).join(""), dot: true, knock: true });

export const VENUE_ICONS = {
  // Goods
  candle: (s) => [
    { d: "M12 2.75c1.35 1.6 2 2.7 2 3.75a2 2 0 0 1-4 0c0-1.05.65-2.15 2-3.75Z", fill: true },
    { d: line([12, 8.5], [12, 10.5]) },
    { d: rect(7.25, 10.5, 9.5, 10.25, s.rect * 0.5), fill: true },
    knockLine([7.25, 14], [16.75, 14]),
  ],
  scent: () => [{ d: [6.5, 17.5].map((x) => `M${x} 19.25c-2.2-1.9 2.2-3.1 0-5s2.2-3.1 0-5`).join("") + "M12 20.75c-2.2-1.9 2.2-3.1 0-5s2.2-3.1 0-5 2.2-3.1 0-5" }],
  leaf: () => [
    { d: "M5.25 18.75C5.25 9.75 10 4.75 19.25 4.75c0 9.25-5 14-14 14Z", fill: true },
    { d: line([5.25, 18.75], [3.75, 20.25]) },
    { d: line([5.25, 18.75], [13.75, 10.25]), knock: true, cut: line([5.25, 18.75], [14.75, 9.25]) },
  ],
  hourglass: (s) => [
    { d: line([5.75, 3.25], [18.25, 3.25]) + line([5.75, 20.75], [18.25, 20.75]) },
    { d: rounded([[7.5, 3.25], [7.5, 6.75], [12, 12], [7.5, 17.25], [7.5, 20.75], [16.5, 20.75], [16.5, 17.25], [12, 12], [16.5, 6.75], [16.5, 3.25]], fil(s, 0.6), true), fill: true },
  ],
  weight: (s) => [
    { d: circle(12, 6, 2.75) },
    { d: rounded([[5.25, 20.25], [7.5, 9.25], [16.5, 9.25], [18.75, 20.25]], fil(s, 0.8), true), fill: true },
  ],
  // Stays
  door: (s) => [
    { d: rounded([[5.75, 20.75], [5.75, 3.25], [18.25, 3.25], [18.25, 20.75]], s.rect * 0.6), fill: true },
    { d: line([3.75, 20.75], [20.25, 20.75]) },
    kdots([[15, 12.5]], s),
  ],
  stairs: (s) => [{ d: rounded([[3.25, 20.25], [20.75, 20.25], [20.75, 3.75], [16.25, 3.75], [16.25, 8], [12, 8], [12, 12], [7.75, 12], [7.75, 16.25], [3.25, 16.25]], s.corner * 0.5, true), fill: true }],
  elevator: (s) => [
    { d: rect(4.75, 2.75, 14.5, 18.5, s.rect), fill: true },
    { d: rounded([[9.25, 10], [12, 7.25], [14.75, 10]], s.tip) + rounded([[9.25, 14], [12, 16.75], [14.75, 14]], s.tip), knock: true },
  ],
  sofa: (s) => [
    { d: rounded([[5.75, 10.75], [5.75, 6.75], [18.25, 6.75], [18.25, 10.75]], s.rect * 0.6) },
    { d: rounded([[3.25, 10.75], [6.75, 10.75], [6.75, 13.5], [17.25, 13.5], [17.25, 10.75], [20.75, 10.75], [20.75, 18], [3.25, 18]], fil(s, 0.6), true), fill: true },
    { d: line([5.5, 18], [5.5, 20.25]) + line([18.5, 18], [18.5, 20.25]) },
  ],
  washer: (s) => [
    { d: rect(4.25, 2.75, 15.5, 18.5, s.rect), fill: true },
    knockLine([4.25, 7], [19.75, 7]),
    { d: circle(12, 14, 4), knock: true },
    kdots([[7.5, 4.9]], s),
  ],
  coffee: () => [
    { d: "M4.25 9.25h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Z", fill: true },
    { d: "M16.25 10.75h1.25a2.5 2.5 0 0 1 0 5h-1.6" },
    { d: line([8.25, 3.25], [8.25, 6]) + line([12.25, 3.25], [12.25, 6]) },
  ],
  car: (s) => [
    { d: "M3.75 17.25V12.5l1.85-4.85a2.25 2.25 0 0 1 2.1-1.4h8.6a2.25 2.25 0 0 1 2.1 1.4l1.85 4.85v4.75Z", fill: true },
    knockLine([3.75, 12.5], [20.25, 12.5]),
    kdots([[7.25, 14.85], [16.75, 14.85]], s),
    { d: line([6.5, 17.25], [6.5, 19.75]) + line([17.5, 17.25], [17.5, 19.75]) },
  ],
  tree: () => [
    { d: circle(12, 9.25, 6), fill: true },
    { d: line([12, 15.25], [12, 20.75]) + line([8.25, 20.75], [15.75, 20.75]) },
    { d: line([12, 10.5], [12, 15.25]), knock: true },
  ],
  // Gyms and gear
  hold: () => [
    { d: "M4.5 11.25C4 7.5 7 4.5 10.5 5.25c1.5.3 2.25-.75 4-.75 3.5 0 6 3 5.25 6.5-.35 1.6.75 2.6.4 4.4-.75 3.6-4.65 5.1-7.9 4.1-1.4-.4-2.4.4-4 .1C4.6 18.9 3.6 15.4 5.25 13.4c.5-.6-.6-1.35-.75-2.15Z", fill: true },
    { d: circle(12.25, 12, 2), knock: true },
  ],
  carabiner: () => [{ d: "M6.25 10.25V9a5.75 5.75 0 0 1 11.5 0v6a5.75 5.75 0 0 1-11.5 0" + line([6.25, 15], [8.75, 10.25]) }],
  shoe: (s) => [
    { d: rounded([[3.25, 5.75], [8.25, 5.75], [9.75, 9.25], [14.25, 11.25], [18.25, 12], [20.75, 14.25], [20.75, 17], [3.25, 17]], fil(s, 0.8), true), fill: true },
    { d: line([3.25, 19.75], [20.75, 19.75]) },
    { d: line([9.25, 12.5], [10.75, 10.75]) + line([12, 13.75], [13.25, 12]), knock: true },
  ],
  mountains: (s) => [{ d: rounded([[2.25, 19.75], [9, 5.75], [13, 13.5], [16, 9], [21.75, 19.75]], fil(s, 0.6), true), fill: true }],
  dumbbell: (s) => [
    { d: rect(5, 6.75, 3.25, 10.5, s.rect * 0.4) + rect(15.75, 6.75, 3.25, 10.5, s.rect * 0.4), fill: true },
    { d: line([8.25, 12], [15.75, 12]) + line([2.75, 9.75], [2.75, 14.25]) + line([21.25, 9.75], [21.25, 14.25]) },
  ],
  lockers: (s) => [
    { d: rect(3.25, 2.75, 17.5, 18.5, s.rect * 0.7), fill: true },
    knockLine([12, 2.75], [12, 21.25]),
    { d: line([6.25, 6.5], [9, 6.5]) + line([6.25, 8.75], [9, 8.75]) + line([15, 6.5], [17.75, 6.5]) + line([15, 8.75], [17.75, 8.75])
      + line([9, 13], [9, 15.5]) + line([15, 13], [15, 15.5]), knock: true },
  ],
  thermometer: () => [
    { d: "M9.75 14.15V5.25a2.25 2.25 0 0 1 4.5 0v8.9a4.25 4.25 0 1 1-4.5 0Z", fill: true },
    { d: line([12, 9], [12, 17.25]), knock: true },
    { d: line([16.75, 6.25], [18.5, 6.25]) + line([16.75, 9.25], [18.5, 9.25]) },
  ],
};

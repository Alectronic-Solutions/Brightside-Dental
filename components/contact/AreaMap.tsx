/* A simplified map of the area, drawn from rough coordinates. No outside map
   service, so it loads with the page and nothing is shared with anyone. */

type Point = [lon: number, lat: number];
const SIZE = 440;
const project = ([lon, lat]: Point) => [(lon + 121.66) * 786, (38.8 - lat) * 1000];

/** Smooth line through the points. */
function path(points: Point[]) {
  const p = points.map(project);
  const at = ([x, y]: number[]) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const mid = (a: number[], b: number[]) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
  const curves = p.slice(1, -1).map((c, i) => `Q${at(c)} ${at(i === p.length - 3 ? p[p.length - 1] : mid(c, p[i + 2]))}`);
  return `M${at(p[0])}${curves.join("")}`;
}

const RIVERS: Point[][] = [
  [[-121.63, 38.81], [-121.62, 38.75], [-121.635, 38.69], [-121.6, 38.65], [-121.555, 38.61], [-121.508, 38.6], [-121.515, 38.57], [-121.545, 38.53], [-121.505, 38.5], [-121.51, 38.46], [-121.53, 38.41], [-121.51, 38.34]],
  [[-121.508, 38.6], [-121.46, 38.6], [-121.42, 38.565], [-121.37, 38.57], [-121.31, 38.61], [-121.24, 38.635], [-121.185, 38.67], [-121.15, 38.71], [-121.09, 38.75]],
];
const ROADS: Point[][] = [
  [[-121.68, 38.67], [-121.59, 38.69], [-121.52, 38.64], [-121.503, 38.58], [-121.515, 38.5], [-121.47, 38.43], [-121.46, 38.34]],
  [[-121.68, 38.56], [-121.57, 38.565], [-121.545, 38.61], [-121.51, 38.635], [-121.44, 38.64], [-121.36, 38.655], [-121.3, 38.71], [-121.25, 38.75], [-121.2, 38.82]],
  [[-121.57, 38.567], [-121.5, 38.568], [-121.46, 38.555], [-121.41, 38.55], [-121.35, 38.572], [-121.27, 38.595], [-121.18, 38.645], [-121.08, 38.655]],
  [[-121.465, 38.557], [-121.46, 38.52], [-121.42, 38.46], [-121.385, 38.41], [-121.35, 38.34]],
];
const TOWNS: { name: string; lines?: string[]; at: Point; dx?: number; dy?: number; end?: boolean }[] = [
  { name: "West Sacramento", lines: ["West", "Sacramento"], at: [-121.555, 38.553], dy: 24, dx: -70 },
  { name: "Elk Grove", at: [-121.372, 38.409] },
  { name: "Rancho Cordova", at: [-121.303, 38.575], dy: 22 },
  { name: "Citrus Heights", at: [-121.281, 38.7], end: true, dx: -12 },
  { name: "Roseville", at: [-121.288, 38.755], end: true, dx: -12 },
  { name: "Folsom", at: [-121.176, 38.678], dy: 26, end: true, dx: 22 },
];

export function AreaMap() {
  const [x, y] = project([-121.485, 38.575]);
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label="Simplified map of the Sacramento area, with West Sacramento, Elk Grove, Rancho Cordova, Citrus Heights, Roseville and Folsom around it"
      className="block w-full rounded-3xl bg-teal-light font-semibold"
    >
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {ROADS.map((r, i) => <path key={i} d={path(r)} stroke="#fff" strokeWidth="7" />)}
        {RIVERS.map((r, i) => <path key={i} d={path(r)} stroke="#6DB9AD" strokeWidth={i ? 6 : 10} />)}
      </g>
      <g fill="#0E1F3D" fontSize="17" stroke="#E3F4F0" strokeWidth="5" paintOrder="stroke" strokeLinejoin="round">
        {TOWNS.map((t) => {
          const [tx, ty] = project(t.at);
          return (
            <g key={t.name}>
              <circle cx={tx} cy={ty} r="6" />
              {(t.lines ?? [t.name]).map((line, i) => (
                <text key={line} x={tx + (t.dx ?? 12)} y={ty + (t.dy ?? 6) + i * 19} textAnchor={t.end ? "end" : "start"}>{line}</text>
              ))}
            </g>
          );
        })}
      </g>
      <circle cx={x} cy={y} r="13" fill="#FFC93C" stroke="#0E1F3D" strokeWidth="5" />
      <text x={x + 24} y={y - 14} fontSize="28" className="font-display font-extrabold" fill="#0E1F3D" stroke="#E3F4F0" strokeWidth="6" paintOrder="stroke" strokeLinejoin="round">
        Sacramento
      </text>
    </svg>
  );
}

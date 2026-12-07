import React from 'react';
import { AngleDiagramSpec } from '../../types/curriculum';

interface MathGeometryDiagramProps {
  spec: AngleDiagramSpec;
  compact?: boolean;
}

/**
 * Mathematically exact SVG renderer for Grade 4 Vietnamese geometry angles.
 * Uses exact trigonometric ray vectors, exact geometric polygon arrowheads
 * (tip strictly at endpoint P1/P2 so OA = OB), exact circular arc / 90° orthogonal
 * right-angle square, outward angle-bisector vertex labeling, and dynamic bounding-box
 * centering so labels never clip or overlap rays/arcs for any 0° < θ ≤ 180°.
 */
export const MathGeometryDiagram: React.FC<MathGeometryDiagramProps> = ({
  spec,
  compact = false,
}) => {
  const { vertex, ray1, ray2 } = spec;
  // Clamp angle strictly within (5°, 180°]
  const degrees = Math.max(5, Math.min(180, Number(spec.degrees) || 90));
  const isRightAngle = Math.abs(degrees - 90) < 0.01;
  const isStraightAngle = Math.abs(degrees - 180) < 0.01;

  // Origin at (0, 0) in math coordinates; we compute exact bounding box afterwards.
  const rayLen = 112;
  const arrowLen = 11;
  const arrowHalfW = 4.6;
  const arcR = 32;
  const rightSquareSize = 20;

  // Unit vectors for ray 1 (0° -> positive X) and ray 2 (θ counter-clockwise in standard math plane -> SVG y inverted)
  const rad = (degrees * Math.PI) / 180;
  const u1x = 1;
  const u1y = 0;
  const u2x = Math.cos(rad);
  const u2y = -Math.sin(rad);

  // Exact ray endpoints (equal Euclidean length = rayLen)
  const p1x = rayLen * u1x;
  const p1y = rayLen * u1y;
  const p2x = rayLen * u2x;
  const p2y = rayLen * u2y;

  // Ray line segments stop at base of arrowhead so stroke never pokes past tip
  const line1EndX = (rayLen - arrowLen + 1.2) * u1x;
  const line1EndY = (rayLen - arrowLen + 1.2) * u1y;
  const line2EndX = (rayLen - arrowLen + 1.2) * u2x;
  const line2EndY = (rayLen - arrowLen + 1.2) * u2y;

  // Exact geometric triangle arrowheads aligned strictly to unit vectors
  const buildArrowPolygon = (tipX: number, tipY: number, ux: number, uy: number): string => {
    const baseX = tipX - arrowLen * ux;
    const baseY = tipY - arrowLen * uy;
    // Perpendicular unit vector (-uy, ux)
    const nx = -uy;
    const ny = ux;
    const leftX = baseX + arrowHalfW * nx;
    const leftY = baseY + arrowHalfW * ny;
    const rightX = baseX - arrowHalfW * nx;
    const rightY = baseY - arrowHalfW * ny;
    return `${tipX.toFixed(2)},${tipY.toFixed(2)} ${leftX.toFixed(2)},${leftY.toFixed(2)} ${rightX.toFixed(2)},${rightY.toFixed(2)}`;
  };

  const arrow1Points = buildArrowPolygon(p1x, p1y, u1x, u1y);
  const arrow2Points = buildArrowPolygon(p2x, p2y, u2x, u2y);

  // Arc endpoints
  const a1x = arcR * u1x;
  const a1y = arcR * u1y;
  const a2x = arcR * u2x;
  const a2y = arcR * u2y;

  // Exact label positions (computed along outward vectors to guarantee zero overlap)
  const labelOffset = 18;
  const labelRay1X = (rayLen + labelOffset) * u1x;
  const labelRay1Y = (rayLen + labelOffset) * u1y;
  const labelRay2X = (rayLen + labelOffset) * u2x;
  const labelRay2Y = (rayLen + labelOffset) * u2y;

  // Vertex label placed strictly along the outward angle bisector (opposite interior arc)
  const bisectorRad = rad / 2;
  const outBisectorX = -Math.cos(bisectorRad);
  const outBisectorY = Math.sin(bisectorRad); // SVG +y is downward
  const vertexLabelDist = isStraightAngle ? 22 : 21;
  const labelVertexX = outBisectorX * vertexLabelDist;
  const labelVertexY = outBisectorY * vertexLabelDist;

  // Exact bounding box across all geometric elements + labels
  const arcTopY = -arcR; // highest point of arc for angles >= 90° (or straight angle)
  const xs = [0, p1x, p2x, labelRay1X, labelRay2X, labelVertexX, a1x, a2x];
  const ys = [
    0,
    p1y,
    p2y,
    labelRay1Y,
    labelRay2Y,
    labelVertexY,
    a1y,
    a2y,
    degrees >= 90 ? arcTopY : Math.min(a1y, a2y),
  ];

  const padX = 24;
  const padY = 20;
  const minX = Math.min(...xs) - padX;
  const maxX = Math.max(...xs) + padX;
  const minY = Math.min(...ys) - padY;
  const maxY = Math.max(...ys) + padY;
  const width = Math.max(180, maxX - minX);
  const height = Math.max(96, maxY - minY);

  // Center the viewBox symmetrically if width/height was expanded to min
  const viewX = (minX + maxX) / 2 - width / 2;
  const viewY = (minY + maxY) / 2 - height / 2;

  return (
    <figure
      className={
        compact
          ? 'rounded-xl bg-slate-50 border border-slate-200 p-2.5 flex flex-col items-center gap-1.5'
          : 'rounded-2xl bg-slate-50 border-2 border-slate-200 p-4 sm:p-5 flex flex-col items-center gap-2.5'
      }
    >
      <svg
        viewBox={`${viewX.toFixed(1)} ${viewY.toFixed(1)} ${width.toFixed(1)} ${height.toFixed(1)}`}
        className={compact ? 'w-full max-w-[220px] h-auto' : 'w-full max-w-[330px] h-auto'}
        role="img"
        aria-label={`Hình vẽ góc đỉnh ${vertex}, cạnh ${vertex}${ray1} và ${vertex}${ray2}`}
      >
        {/* Subtle interior angle sector shading */}
        {isRightAngle ? (
          <path
            d={`M 0 0 L ${rightSquareSize} 0 L ${rightSquareSize} ${-rightSquareSize} L 0 ${-rightSquareSize} Z`}
            fill="#fef3c7"
            fillOpacity="0.65"
          />
        ) : (
          <path
            d={`M 0 0 L ${a1x.toFixed(2)} ${a1y.toFixed(2)} A ${arcR} ${arcR} 0 0 0 ${a2x.toFixed(2)} ${a2y.toFixed(2)} Z`}
            fill="#fef3c7"
            fillOpacity="0.6"
          />
        )}

        {/* Exact geometric angle symbol: orthogonal square for 90°, circular arc otherwise */}
        {isRightAngle ? (
          <path
            d={`M ${rightSquareSize} 0 L ${rightSquareSize} ${-rightSquareSize} L 0 ${-rightSquareSize}`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2.4"
            strokeLinejoin="miter"
          />
        ) : (
          <path
            d={`M ${a1x.toFixed(2)} ${a1y.toFixed(2)} A ${arcR} ${arcR} 0 0 0 ${a2x.toFixed(2)} ${a2y.toFixed(2)}`}
            fill="none"
            stroke="#d97706"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        )}

        {/* Ray 1 & Ray 2 (exact equal length = rayLen) */}
        <line
          x1="0"
          y1="0"
          x2={line1EndX.toFixed(2)}
          y2={line1EndY.toFixed(2)}
          stroke="#0369a1"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <polygon points={arrow1Points} fill="#0369a1" />

        <line
          x1="0"
          y1="0"
          x2={line2EndX.toFixed(2)}
          y2={line2EndY.toFixed(2)}
          stroke="#0369a1"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <polygon points={arrow2Points} fill="#0369a1" />

        {/* Exact vertex point O */}
        <circle cx="0" cy="0" r="4" fill="#0f172a" />

        {/* Point labels */}
        <text
          x={labelVertexX.toFixed(2)}
          y={labelVertexY.toFixed(2)}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-slate-950 font-bold text-[15px] select-none"
        >
          {vertex}
        </text>
        <text
          x={labelRay1X.toFixed(2)}
          y={labelRay1Y.toFixed(2)}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-sky-900 font-bold text-[15px] select-none"
        >
          {ray1}
        </text>
        <text
          x={labelRay2X.toFixed(2)}
          y={labelRay2Y.toFixed(2)}
          textAnchor="middle"
          dominantBaseline="central"
          className="fill-sky-900 font-bold text-[15px] select-none"
        >
          {ray2}
        </text>
      </svg>
      {!compact && (
        <figcaption className="text-sm font-medium text-slate-700 text-center">
          Hình vẽ góc đỉnh {vertex}, cạnh {vertex}
          {ray1} và {vertex}
          {ray2}
        </figcaption>
      )}
    </figure>
  );
};

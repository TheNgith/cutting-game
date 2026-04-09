/**
 * Clip a convex polygon by a vertical line x = cutX.
 * Returns the sub-polygon on the specified side.
 */
export function clipPolygonByVerticalLine(vertices, cutX, keepLeft) {
  const output = [];
  const n = vertices.length;

  for (let i = 0; i < n; i++) {
    const current = vertices[i];
    const next = vertices[(i + 1) % n];

    const currentInside = keepLeft ? current.x <= cutX : current.x >= cutX;
    const nextInside = keepLeft ? next.x <= cutX : next.x >= cutX;

    if (currentInside) {
      output.push(current);
    }

    if (currentInside !== nextInside) {
      const t = (cutX - current.x) / (next.x - current.x);
      const intersectY = current.y + t * (next.y - current.y);
      output.push({ x: cutX, y: intersectY });
    }
  }

  return output;
}

/**
 * Calculate the area of a simple polygon using the Shoelace formula.
 */
export function polygonArea(vertices) {
  let area = 0;
  const n = vertices.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    area += vertices[i].x * vertices[j].y;
    area -= vertices[j].x * vertices[i].y;
  }
  return Math.abs(area) / 2;
}

/**
 * Get the axis-aligned bounding box of a polygon.
 */
export function getPolygonBounds(vertices) {
  let minX = Infinity, maxX = -Infinity;
  let minY = Infinity, maxY = -Infinity;
  for (const v of vertices) {
    if (v.x < minX) minX = v.x;
    if (v.x > maxX) maxX = v.x;
    if (v.y < minY) minY = v.y;
    if (v.y > maxY) maxY = v.y;
  }
  return { minX, maxX, minY, maxY };
}

/**
 * Compute the centroid of a polygon.
 */
export function polygonCentroid(vertices) {
  let cx = 0, cy = 0;
  for (const v of vertices) {
    cx += v.x;
    cy += v.y;
  }
  return { x: cx / vertices.length, y: cy / vertices.length };
}

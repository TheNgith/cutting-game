/**
 * Generate a random convex polygon for a given round.
 * Complexity increases with round number.
 */
export function generateShape(round, centerX, centerY, avgRadius) {
  const numVertices = Math.min(3 + round, 12);
  const irregularity = Math.min(0.15 + (round - 1) * 0.1, 0.8);

  const baseAngleStep = (2 * Math.PI) / numVertices;
  const angles = [];

  for (let i = 0; i < numVertices; i++) {
    const base = i * baseAngleStep;
    const jitter = (Math.random() * 2 - 1) * irregularity * baseAngleStep;
    angles.push(base + jitter);
  }

  // Sort to maintain convexity
  angles.sort((a, b) => a - b);

  const vertices = angles.map(angle => {
    const radiusJitter = 1 + (Math.random() * 2 - 1) * irregularity * 0.4;
    const r = avgRadius * radiusJitter;
    return {
      x: centerX + r * Math.cos(angle),
      y: centerY + r * Math.sin(angle)
    };
  });

  return vertices;
}

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Clear all children from the SVG element.
 */
export function clearSVG(svg) {
  const defs = svg.querySelector('defs');
  svg.innerHTML = '';
  if (defs) svg.appendChild(defs);
}

/**
 * Ensure the shadow filter exists in the SVG defs.
 */
export function ensureFilter(svg) {
  let defs = svg.querySelector('defs');
  if (!defs) {
    defs = document.createElementNS(SVG_NS, 'defs');
    svg.prepend(defs);
  }
  if (!defs.querySelector('#shadow-filter')) {
    const filter = document.createElementNS(SVG_NS, 'filter');
    filter.setAttribute('id', 'shadow-filter');
    filter.setAttribute('x', '-50%');
    filter.setAttribute('y', '-30%');
    filter.setAttribute('width', '200%');
    filter.setAttribute('height', '200%');

    const shadow = document.createElementNS(SVG_NS, 'feDropShadow');
    shadow.setAttribute('dx', '0');
    shadow.setAttribute('dy', '12');
    shadow.setAttribute('stdDeviation', '20');
    shadow.setAttribute('flood-color', 'rgba(45, 51, 53, 0.06)');
    filter.appendChild(shadow);
    defs.appendChild(filter);
  }
}

/**
 * Convert vertices array to SVG points string.
 */
function verticesToPoints(vertices) {
  return vertices.map(v => `${v.x},${v.y}`).join(' ');
}

/**
 * Render the main shape polygon.
 */
export function renderShape(svg, vertices, color) {
  ensureFilter(svg);

  const polygon = document.createElementNS(SVG_NS, 'polygon');
  polygon.setAttribute('points', verticesToPoints(vertices));
  polygon.setAttribute('fill', color);
  polygon.setAttribute('filter', 'url(#shadow-filter)');
  polygon.classList.add('shape', 'drift-in');
  svg.appendChild(polygon);
  return polygon;
}

/**
 * Render the vertical cut line.
 */
export function renderCutLine(svg, viewBoxHeight) {
  const line = document.createElementNS(SVG_NS, 'line');
  line.setAttribute('x1', '0');
  line.setAttribute('y1', '0');
  line.setAttribute('x2', '0');
  line.setAttribute('y2', viewBoxHeight);
  line.setAttribute('stroke', 'rgba(59, 99, 125, 0.3)');
  line.setAttribute('stroke-width', '2');
  line.setAttribute('stroke-dasharray', '8 6');
  line.classList.add('cut-line');
  line.style.display = 'none';
  svg.appendChild(line);
  return line;
}

/**
 * Update the cut line's X position.
 */
export function updateCutLinePosition(line, x) {
  line.setAttribute('x1', x);
  line.setAttribute('x2', x);
}

/**
 * Render the two halves after splitting (shapes only, no labels).
 */
export function renderHalves(svg, leftVerts, rightVerts, color) {
  const leftGroup = document.createElementNS(SVG_NS, 'g');
  leftGroup.classList.add('half', 'half-left');

  const leftPoly = document.createElementNS(SVG_NS, 'polygon');
  leftPoly.setAttribute('points', verticesToPoints(leftVerts));
  leftPoly.setAttribute('fill', color);
  leftPoly.setAttribute('filter', 'url(#shadow-filter)');
  leftGroup.appendChild(leftPoly);

  const rightGroup = document.createElementNS(SVG_NS, 'g');
  rightGroup.classList.add('half', 'half-right');

  const rightPoly = document.createElementNS(SVG_NS, 'polygon');
  rightPoly.setAttribute('points', verticesToPoints(rightVerts));
  rightPoly.setAttribute('fill', color);
  rightPoly.setAttribute('filter', 'url(#shadow-filter)');
  rightGroup.appendChild(rightPoly);

  svg.appendChild(leftGroup);
  svg.appendChild(rightGroup);

  // Trigger reflow then animate
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      leftGroup.classList.add('split-away');
      rightGroup.classList.add('split-away');
    });
  });

  return { leftGroup, rightGroup };
}

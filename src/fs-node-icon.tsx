type Point = readonly [number, number];

type PathCommand =
  | { type: 'M' | 'L'; start: Point; end: Point }
  | { type: 'A'; start: Point; end: Point; rx: number; ry: number; rotation: number; largeArc: number; sweep: number }
  | { type: 'C'; start: Point; end: Point; control1: Point; control2: Point }
  | { type: 'Q'; start: Point; end: Point; control: Point }
  | { type: 'Z'; start: Point; end: Point };

const format = (value: number) => String(Number(value.toFixed(3)));
const point = (x: number, y: number): Point => [x, y];
const pathCache = new Map<string, string>();
const protectedIntrinsicRadius = 2.5;
const protectedDetailExtent = 0.25;

const tokenizePath = (value: string) =>
  value.match(/[a-zA-Z]|[-+]?(?:\d*\.?\d+)(?:e[-+]?\d+)?/gi) ?? [];

const parseAdjustablePath = (value: string): PathCommand[] | null => {
  const tokens = tokenizePath(value);
  const commands: PathCommand[] = [];
  let cursor = point(0, 0);
  let subpathStart = cursor;
  let previousCubicControl: Point | null = null;
  let previousQuadraticControl: Point | null = null;
  let command = '';
  let index = 0;
  let movePair = 0;

  const number = () => {
    const token = tokens[index++];
    if (token === undefined || /^[a-zA-Z]$/.test(token)) throw new Error('Invalid SVG path data');
    return Number(token);
  };

  try {
    while (index < tokens.length) {
      if (/^[a-zA-Z]$/.test(tokens[index])) {
        command = tokens[index++];
        movePair = 0;
      }
      if (!command) return null;
      const relative = command === command.toLowerCase();
      const upper = command.toUpperCase();

      if (upper === 'Z') {
        commands.push({ type: 'Z', start: cursor, end: subpathStart });
        cursor = subpathStart;
        previousCubicControl = null;
        previousQuadraticControl = null;
        command = '';
        continue;
      }

      if (upper === 'M' || upper === 'L') {
        const x = number();
        const y = number();
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        const type = upper === 'M' && movePair === 0 ? 'M' : 'L';
        commands.push({ type, start: cursor, end });
        cursor = end;
        if (type === 'M') subpathStart = end;
        previousCubicControl = null;
        previousQuadraticControl = null;
        movePair += 1;
        continue;
      }

      if (upper === 'H') {
        const x = number();
        const end = point(relative ? cursor[0] + x : x, cursor[1]);
        commands.push({ type: 'L', start: cursor, end });
        cursor = end;
        previousCubicControl = null;
        previousQuadraticControl = null;
        continue;
      }

      if (upper === 'V') {
        const y = number();
        const end = point(cursor[0], relative ? cursor[1] + y : y);
        commands.push({ type: 'L', start: cursor, end });
        cursor = end;
        previousCubicControl = null;
        previousQuadraticControl = null;
        continue;
      }

      if (upper === 'A') {
        const rx = number();
        const ry = number();
        const rotation = number();
        const largeArc = number();
        const sweep = number();
        const x = number();
        const y = number();
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        commands.push({ type: 'A', start: cursor, end, rx, ry, rotation, largeArc, sweep });
        cursor = end;
        previousCubicControl = null;
        previousQuadraticControl = null;
        continue;
      }

      if (upper === 'C') {
        const x1 = number();
        const y1 = number();
        const x2 = number();
        const y2 = number();
        const x = number();
        const y = number();
        const control1 = point(relative ? cursor[0] + x1 : x1, relative ? cursor[1] + y1 : y1);
        const control2 = point(relative ? cursor[0] + x2 : x2, relative ? cursor[1] + y2 : y2);
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        commands.push({ type: 'C', start: cursor, end, control1, control2 });
        cursor = end;
        previousCubicControl = control2;
        previousQuadraticControl = null;
        continue;
      }

      if (upper === 'S') {
        const x2 = number();
        const y2 = number();
        const x = number();
        const y = number();
        const control1 = previousCubicControl
          ? point(cursor[0] * 2 - previousCubicControl[0], cursor[1] * 2 - previousCubicControl[1])
          : cursor;
        const control2 = point(relative ? cursor[0] + x2 : x2, relative ? cursor[1] + y2 : y2);
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        commands.push({ type: 'C', start: cursor, end, control1, control2 });
        cursor = end;
        previousCubicControl = control2;
        previousQuadraticControl = null;
        continue;
      }

      if (upper === 'Q') {
        const x1 = number();
        const y1 = number();
        const x = number();
        const y = number();
        const control = point(relative ? cursor[0] + x1 : x1, relative ? cursor[1] + y1 : y1);
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        commands.push({ type: 'Q', start: cursor, end, control });
        cursor = end;
        previousQuadraticControl = control;
        previousCubicControl = null;
        continue;
      }

      if (upper === 'T') {
        const x = number();
        const y = number();
        const control: Point = previousQuadraticControl
          ? point(cursor[0] * 2 - previousQuadraticControl[0], cursor[1] * 2 - previousQuadraticControl[1])
          : cursor;
        const end = point(relative ? cursor[0] + x : x, relative ? cursor[1] + y : y);
        commands.push({ type: 'Q', start: cursor, end, control });
        cursor = end;
        previousQuadraticControl = control;
        previousCubicControl = null;
        continue;
      }

      return null;
    }
  } catch {
    return null;
  }

  return commands;
};

const lineIntersection = (originA: Point, directionA: Point, originB: Point, directionB: Point): Point | null => {
  const cross = directionA[0] * directionB[1] - directionA[1] * directionB[0];
  if (Math.abs(cross) < 0.0001) return null;
  const offset = point(originB[0] - originA[0], originB[1] - originA[1]);
  const distance = (offset[0] * directionB[1] - offset[1] * directionB[0]) / cross;
  return point(originA[0] + directionA[0] * distance, originA[1] + directionA[1] * distance);
};

const unit = (from: Point, to: Point): Point | null => {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const length = Math.hypot(dx, dy);
  return length < 0.0001 ? null : point(dx / length, dy / length);
};

const simplifyPolyline = (sourcePoints: readonly Point[], closed: boolean) => {
  if (sourcePoints.length < 3) return [...sourcePoints];
  return sourcePoints.filter((current, index) => {
    if (!closed && (index === 0 || index === sourcePoints.length - 1)) return true;
    const previous = sourcePoints[(index - 1 + sourcePoints.length) % sourcePoints.length];
    const next = sourcePoints[(index + 1) % sourcePoints.length];
    const incoming = unit(previous, current);
    const outgoing = unit(current, next);
    if (!incoming || !outgoing) return false;
    const cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0];
    const direction = incoming[0] * outgoing[0] + incoming[1] * outgoing[1];
    return Math.abs(cross) > 0.0001 || direction < 0.9999;
  });
};

const roundedPolyline = (sourcePoints: readonly Point[], radius: number, closed: boolean, selected?: ReadonlySet<string>) => {
  const points = simplifyPolyline(sourcePoints, closed);
  if (points.length < 2) return '';
  if (radius <= 0) {
    return `${points.map(([x, y], itemIndex) => `${itemIndex ? 'L' : 'M'}${format(x)} ${format(y)}`).join(' ')}${closed ? ' Z' : ''}`;
  }

  const getCorner = (itemIndex: number) => {
    const current = points[itemIndex];
    if (selected && !selected.has(current.join(','))) {
      return { start: current, end: current, radius: 0, sweep: 0 };
    }
    const previous = points[(itemIndex - 1 + points.length) % points.length];
    const next = points[(itemIndex + 1) % points.length];
    const previousUnit = unit(current, previous) ?? point(0, 0);
    const nextUnit = unit(current, next) ?? point(0, 0);
    const previousLength = Math.hypot(previous[0] - current[0], previous[1] - current[1]);
    const nextLength = Math.hypot(next[0] - current[0], next[1] - current[1]);
    const dot = Math.max(-0.999999, Math.min(0.999999, previousUnit[0] * nextUnit[0] + previousUnit[1] * nextUnit[1]));
    const angle = Math.acos(dot);
    const tangent = Math.min(radius / Math.tan(angle / 2), previousLength * 0.45, nextLength * 0.45);
    const effectiveRadius = tangent * Math.tan(angle / 2);
    const start = point(current[0] + previousUnit[0] * tangent, current[1] + previousUnit[1] * tangent);
    const end = point(current[0] + nextUnit[0] * tangent, current[1] + nextUnit[1] * tangent);
    const incoming = point(current[0] - previous[0], current[1] - previous[1]);
    const outgoing = point(next[0] - current[0], next[1] - current[1]);
    const sweep = incoming[0] * outgoing[1] - incoming[1] * outgoing[0] > 0 ? 1 : 0;
    return { start, end, radius: effectiveRadius, sweep };
  };

  if (!closed) {
    let output = `M${format(points[0][0])} ${format(points[0][1])}`;
    for (let itemIndex = 1; itemIndex < points.length - 1; itemIndex += 1) {
      const corner = getCorner(itemIndex);
      output += ` L${format(corner.start[0])} ${format(corner.start[1])}`;
      if (corner.radius) output += ` A${format(corner.radius)} ${format(corner.radius)} 0 0 ${corner.sweep} ${format(corner.end[0])} ${format(corner.end[1])}`;
    }
    const last = points[points.length - 1];
    return `${output} L${format(last[0])} ${format(last[1])}`;
  }

  const corners = points.map((_, itemIndex) => getCorner(itemIndex));
  let output = `M${format(corners[0].end[0])} ${format(corners[0].end[1])}`;
  for (let itemIndex = 1; itemIndex < corners.length; itemIndex += 1) {
    const corner = corners[itemIndex];
    output += ` L${format(corner.start[0])} ${format(corner.start[1])}`;
    if (corner.radius) output += ` A${format(corner.radius)} ${format(corner.radius)} 0 0 ${corner.sweep} ${format(corner.end[0])} ${format(corner.end[1])}`;
  }
  const first = corners[0];
  return first.radius
    ? `${output} L${format(first.start[0])} ${format(first.start[1])} A${format(first.radius)} ${format(first.radius)} 0 0 ${first.sweep} ${format(first.end[0])} ${format(first.end[1])} Z`
    : `${output} Z`;
};

const transformParsedPath = (input: PathCommand[], radius: number, selected?: ReadonlySet<string>) => {
  const commands = input.map((command) => ({ ...command })) as PathCommand[];
  const subpaths: PathCommand[][] = [];
  let subpath: PathCommand[] = [];
  for (const command of commands) {
    if (command.type === 'M' && subpath.length) {
      subpaths.push(subpath);
      subpath = [];
    }
    subpath.push(command);
  }
  if (subpath.length) subpaths.push(subpath);

  return subpaths.map((items) => {
    const move = items[0];
    const drawable = items.slice(1);
    const hasCurves = drawable.some((command) => ['A', 'C', 'Q'].includes(command.type));
    const closed = drawable[drawable.length - 1]?.type === 'Z';

    const detailPoints = items.flatMap((command) => {
      if (command.type === 'C') return [command.end, command.control1, command.control2];
      if (command.type === 'Q') return [command.end, command.control];
      return [command.end];
    });
    const detailXs = detailPoints.map(([x]) => x);
    const detailYs = detailPoints.map(([, y]) => y);
    const detailWidth = Math.max(...detailXs) - Math.min(...detailXs);
    const detailHeight = Math.max(...detailYs) - Math.min(...detailYs);
    const isProtectedPointDetail = detailWidth <= protectedDetailExtent && detailHeight <= protectedDetailExtent;

    if (!hasCurves) {
      const lines = drawable.filter((command) => command.type === 'L');
      const points = [move.end, ...lines.map((command) => command.end)];
      const lastPoint = points[points.length - 1];
      if (closed && points.length > 1 && lastPoint?.[0] === points[0][0] && lastPoint?.[1] === points[0][1]) points.pop();
      // Tiny closed subpaths are semantic dots, indicators, or punctuation.
      // They must keep their source geometry even when they share stroke1 with
      // an adjustable outer silhouette.
      return roundedPolyline(points, isProtectedPointDetail ? 0 : radius, closed, selected);
    }

    const overrides = new Map<number, { start: Point; end: Point; radius: number; sweep: number } | null>();
    const lineCornerOverrides = new Map<number, { start: Point; end: Point; radius: number; sweep: number; explicitClose?: boolean }>();
    for (let itemIndex = 0; itemIndex < drawable.length; itemIndex += 1) {
      if (selected) break; // Explicit vertices leave existing curves intact.
      const curve = drawable[itemIndex];
      const previous = itemIndex > 0 ? drawable[itemIndex - 1] : closed ? drawable[drawable.length - 1] : null;
      const next = drawable[itemIndex + 1] ?? null;
      if (!previous || !next || !['L', 'Z'].includes(previous.type) || !['L', 'Z'].includes(next.type)) continue;

      let incoming: Point | null = null;
      let outgoing: Point | null = null;
      if (curve.type === 'A') {
        if (
          curve.largeArc !== 0
          || Math.abs(curve.rotation) > 0.001
          || Math.abs(curve.rx - curve.ry) > 0.001
          || curve.rx >= protectedIntrinsicRadius
        ) continue;
        incoming = unit(previous.start, previous.end);
        outgoing = unit(next.start, next.end);
      } else if (curve.type === 'C') {
        incoming = unit(curve.start, curve.control1);
        outgoing = unit(curve.control2, curve.end);
      } else if (curve.type === 'Q') {
        incoming = unit(curve.start, curve.control);
        outgoing = unit(curve.control, curve.end);
      } else {
        continue;
      }

      if (!incoming || !outgoing) continue;
      const previousLine = unit(previous.start, previous.end);
      const nextLine = unit(next.start, next.end);
      if (!previousLine || !nextLine) continue;
      if (incoming[0] * previousLine[0] + incoming[1] * previousLine[1] < 0.985) continue;
      if (outgoing[0] * nextLine[0] + outgoing[1] * nextLine[1] < 0.985) continue;

      const corner = lineIntersection(curve.start, incoming, curve.end, outgoing);
      if (!corner) continue;
      const oldIncoming = Math.hypot(corner[0] - curve.start[0], corner[1] - curve.start[1]);
      const oldOutgoing = Math.hypot(corner[0] - curve.end[0], corner[1] - curve.end[1]);
      const sourceRadius = curve.type === 'A' ? curve.rx : Math.max(oldIncoming, oldOutgoing);
      // Large curves define the icon's silhouette (circles, nodes, book spines, etc.).
      // The global radius control may tune small corner fillets, but must not reshape
      // these intrinsic semantic curves.
      if (sourceRadius >= protectedIntrinsicRadius) continue;
      if (oldIncoming > Math.max(5, sourceRadius * 2.75) || oldOutgoing > Math.max(5, sourceRadius * 2.75)) continue;
      const incomingDot = (corner[0] - curve.start[0]) * incoming[0] + (corner[1] - curve.start[1]) * incoming[1];
      const outgoingDot = (corner[0] - curve.end[0]) * outgoing[0] + (corner[1] - curve.end[1]) * outgoing[1];
      if (incomingDot < -0.01 || outgoingDot > 0.01) continue;

      const previousDirection = point(-incoming[0], -incoming[1]);
      const dot = Math.max(-0.999999, Math.min(0.999999, previousDirection[0] * outgoing[0] + previousDirection[1] * outgoing[1]));
      const angle = Math.acos(dot);
      const previousLength = Math.hypot(corner[0] - previous.start[0], corner[1] - previous.start[1]);
      const nextLength = Math.hypot(next.end[0] - corner[0], next.end[1] - corner[1]);
      const tangent = radius <= 0 ? 0 : Math.min(radius / Math.tan(angle / 2), previousLength * 0.45, nextLength * 0.45);
      const effectiveRadius = tangent * Math.tan(angle / 2);
      const start = point(corner[0] - incoming[0] * tangent, corner[1] - incoming[1] * tangent);
      const end = point(corner[0] + outgoing[0] * tangent, corner[1] + outgoing[1] * tangent);
      const sweep = incoming[0] * outgoing[1] - incoming[1] * outgoing[0] > 0 ? 1 : 0;

      if (previous.type === 'L') previous.end = start;
      if (previous.type === 'Z' && move.type === 'M') move.end = start;
      overrides.set(itemIndex, radius <= 0 ? null : { start, end, radius: effectiveRadius, sweep });
    }

    if (radius > 0) {
      for (let itemIndex = 0; itemIndex < drawable.length; itemIndex += 1) {
        const current = drawable[itemIndex];
        const next = drawable[itemIndex + 1] ?? null;
        if (current.type !== 'L' || !next || !['L', 'Z'].includes(next.type)) continue;

        const corner = current.end;
        if (selected && !selected.has(corner.join(','))) continue;
        const nextPoint = next.type === 'L' ? next.end : move.end;
        const incoming = unit(current.start, corner);
        const outgoing = unit(corner, nextPoint);
        if (!incoming || !outgoing) continue;

        const previousDirection = point(-incoming[0], -incoming[1]);
        const dot = Math.max(-0.999999, Math.min(0.999999, previousDirection[0] * outgoing[0] + previousDirection[1] * outgoing[1]));
        const angle = Math.acos(dot);
        const tangentFactor = Math.tan(angle / 2);
        const cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0];
        if (Math.abs(cross) < 0.0001 || tangentFactor < 0.0001) continue;

        const previousLength = Math.hypot(corner[0] - current.start[0], corner[1] - current.start[1]);
        const nextLength = Math.hypot(nextPoint[0] - corner[0], nextPoint[1] - corner[1]);
        const tangent = Math.min(radius / tangentFactor, previousLength * 0.45, nextLength * 0.45);
        if (tangent < 0.0001) continue;

        const effectiveRadius = tangent * tangentFactor;
        const start = point(corner[0] - incoming[0] * tangent, corner[1] - incoming[1] * tangent);
        const end = point(corner[0] + outgoing[0] * tangent, corner[1] + outgoing[1] * tangent);
        current.end = start;
        lineCornerOverrides.set(itemIndex, { start, end, radius: effectiveRadius, sweep: cross > 0 ? 1 : 0 });
      }

      if (closed && drawable[0]?.type === 'L' && drawable[drawable.length - 1]?.type === 'Z') {
        const closingLineIndex = drawable.length - 2;
        const closingLine = drawable[closingLineIndex];
        if (closingLine?.type === 'L') {
          const corner = move.end;
          // Some filled SVGs repeat the M point with an explicit L before Z.
          // In that case the final Z has zero length, so use that last L as
          // the incoming edge and trim it instead of skipping the corner.
          const explicitClose = Math.hypot(closingLine.end[0] - corner[0], closingLine.end[1] - corner[1]) < 0.0001;
          const incomingStart = explicitClose ? closingLine.start : closingLine.end;
          const incoming = unit(incomingStart, corner);
          const outgoing = unit(corner, drawable[0].end);
          if (incoming && outgoing && (!selected || selected.has(corner.join(',')))) {
            const previousDirection = point(-incoming[0], -incoming[1]);
            const dot = Math.max(-0.999999, Math.min(0.999999, previousDirection[0] * outgoing[0] + previousDirection[1] * outgoing[1]));
            const angle = Math.acos(dot);
            const tangentFactor = Math.tan(angle / 2);
            const cross = incoming[0] * outgoing[1] - incoming[1] * outgoing[0];
            if (Math.abs(cross) >= 0.0001 && tangentFactor >= 0.0001) {
              const previousLength = Math.hypot(corner[0] - incomingStart[0], corner[1] - incomingStart[1]);
              const nextLength = Math.hypot(drawable[0].end[0] - corner[0], drawable[0].end[1] - corner[1]);
              const tangent = Math.min(radius / tangentFactor, previousLength * 0.45, nextLength * 0.45);
              if (tangent >= 0.0001) {
                const effectiveRadius = tangent * tangentFactor;
                const start = point(corner[0] - incoming[0] * tangent, corner[1] - incoming[1] * tangent);
                const end = point(corner[0] + outgoing[0] * tangent, corner[1] + outgoing[1] * tangent);
                if (explicitClose) closingLine.end = start;
                move.end = end;
                lineCornerOverrides.set(drawable.length - 1, { start, end, radius: effectiveRadius, sweep: cross > 0 ? 1 : 0, explicitClose });
              }
            }
          }
        }
      }
    }

    let output = `M${format(move.end[0])} ${format(move.end[1])}`;
    drawable.forEach((command, itemIndex) => {
      if (overrides.has(itemIndex)) {
        const override = overrides.get(itemIndex);
        if (override) output += ` A${format(override.radius)} ${format(override.radius)} 0 0 ${override.sweep} ${format(override.end[0])} ${format(override.end[1])}`;
        return;
      }
      if (command.type === 'L') {
        output += ` L${format(command.end[0])} ${format(command.end[1])}`;
        const lineCorner = lineCornerOverrides.get(itemIndex);
        if (lineCorner) output += ` A${format(lineCorner.radius)} ${format(lineCorner.radius)} 0 0 ${lineCorner.sweep} ${format(lineCorner.end[0])} ${format(lineCorner.end[1])}`;
      }
      if (command.type === 'A') output += ` A${format(command.rx)} ${format(command.ry)} ${format(command.rotation)} ${command.largeArc} ${command.sweep} ${format(command.end[0])} ${format(command.end[1])}`;
      if (command.type === 'C') output += ` C${format(command.control1[0])} ${format(command.control1[1])} ${format(command.control2[0])} ${format(command.control2[1])} ${format(command.end[0])} ${format(command.end[1])}`;
      if (command.type === 'Q') output += ` Q${format(command.control[0])} ${format(command.control[1])} ${format(command.end[0])} ${format(command.end[1])}`;
      if (command.type === 'Z') {
        const closingCorner = lineCornerOverrides.get(itemIndex);
        if (closingCorner) output += `${closingCorner.explicitClose ? '' : ` L${format(closingCorner.start[0])} ${format(closingCorner.start[1])}`} A${format(closingCorner.radius)} ${format(closingCorner.radius)} 0 0 ${closingCorner.sweep} ${format(closingCorner.end[0])} ${format(closingCorner.end[1])}`;
        output += ' Z';
      }
    });
    return output;
  }).join(' ');
};

const transformPath = (value: string, radius: number, cornerPoints?: string) => {
  const cacheKey = `${radius}|${cornerPoints ?? ''}|${value}`;
  const cached = pathCache.get(cacheKey);
  if (cached) return cached;
  const parsed = parseAdjustablePath(value);
  const selected = cornerPoints ? new Set(cornerPoints.split(' ')) : undefined;
  const output = parsed ? transformParsedPath(parsed, radius, selected) : value;
  pathCache.set(cacheKey, output);
  return output;
};

export const toMasterGoEditablePath = (value: string) => transformPath(value, 0);
export const adjustPathCornerRadius = (value: string, radius: number, cornerPoints?: string) =>
  transformPath(value, Math.max(0, radius), cornerPoints);

/** Restores a rounded or beveled rectangular outer subpath to a sharp master. */
export const straightenBeveledRectanglePath = (
  value: string,
  expected: { x: number; y: number; width: number; height: number }
): string | null => {
  const subpaths = value.trim().split(/(?=M)/).filter(Boolean);
  let changed = false;
  const output = subpaths.map((subpath) => {
    if (changed) return subpath;
    const commands = parseAdjustablePath(subpath);
    if (!commands || commands[0]?.type !== 'M' || commands[commands.length - 1]?.type !== 'Z') return subpath;
    const points = commands.slice(0, -1).flatMap((command) => {
      if (command.type === 'C') return [command.end, command.control1, command.control2];
      if (command.type === 'Q') return [command.end, command.control];
      return [command.end];
    });
    const left = Math.min(...points.map(([x]) => x));
    const right = Math.max(...points.map(([x]) => x));
    const top = Math.min(...points.map(([, y]) => y));
    const bottom = Math.max(...points.map(([, y]) => y));
    const width = right - left;
    const height = bottom - top;
    if (Math.abs(width - expected.width) > 1.5 || Math.abs(height - expected.height) > 1.5
      || Math.abs(left - expected.x) > 1.5 || Math.abs(top - expected.y) > 1.5) return subpath;
    const horizontal = commands.filter((command) => command.type === 'L'
      && Math.abs(command.end[1] - command.start[1]) < 0.2
      && Math.abs(command.end[0] - command.start[0]) >= width * 0.4).length;
    const vertical = commands.filter((command) => command.type === 'L'
      && Math.abs(command.end[0] - command.start[0]) < 0.2
      && Math.abs(command.end[1] - command.start[1]) >= height * 0.4).length;
    if (horizontal < 2 || vertical < 2) return subpath;
    changed = true;
    return `M${format(expected.x)} ${format(expected.y)}H${format(expected.x + expected.width)}V${format(expected.y + expected.height)}H${format(expected.x)}Z`;
  });
  return changed ? output.join(' ') : null;
};

/** Straightens short bevels at the corners of a rectangular frame without
 * replacing its other strokes (for example a calendar's top tabs). */
export const straightenFrameCornerBevels = (
  value: string,
  options?: { preserveTopDiagonals?: boolean }
): string | null => {
  const subpaths = value.trim().split(/(?=M)/).filter(Boolean);
  let changed = false;
  const result = subpaths.map((subpath) => {
    const commands = parseAdjustablePath(subpath);
    const isClosed = commands?.[commands.length - 1]?.type === 'Z';
    if (!commands || commands[0]?.type !== 'M'
      || commands.slice(1, isClosed ? -1 : undefined).some((command) => command.type !== 'L')) return subpath;
    const vertices = commands.slice(0, isClosed ? -1 : undefined).map((command) => command.end);
    if (vertices.length < 5) return subpath;
    const left = Math.min(...vertices.map(([x]) => x));
    const right = Math.max(...vertices.map(([x]) => x));
    const top = Math.min(...vertices.map(([, y]) => y));
    const bottom = Math.max(...vertices.map(([, y]) => y));
    const width = right - left;
    const height = bottom - top;
    if (width < 8 || height < 8) return subpath;
    const axis = (a: Point, b: Point) => Math.abs(a[0] - b[0]) < 0.15 ? 'v'
      : Math.abs(a[1] - b[1]) < 0.15 ? 'h' : null;
    const removed = new Set<number>();
    const replaced = new Map<number, Point>();
    for (let i = 0; i < vertices.length; i += 1) {
      if (!isClosed && (i === 0 || i + 2 >= vertices.length)) continue;
      const previousIndex = (i - 1 + vertices.length) % vertices.length;
      const nextIndex = (i + 1) % vertices.length;
      const afterIndex = (i + 2) % vertices.length;
      const before = vertices[previousIndex];
      const start = vertices[i];
      const end = vertices[nextIndex];
      const after = vertices[afterIndex];
      const entering = axis(before, start);
      const leaving = axis(end, after);
      if (!entering || !leaving || entering === leaving
        || axis(start, end) || removed.has(i) || removed.has(nextIndex)) continue;
      const diagonal = Math.hypot(end[0] - start[0], end[1] - start[1]);
      const beforeLength = Math.hypot(start[0] - before[0], start[1] - before[1]);
      const afterLength = Math.hypot(after[0] - end[0], after[1] - end[1]);
      if (diagonal > Math.min(width, height) * 0.24
        || beforeLength < Math.min(width, height) * 0.18
        || afterLength < Math.min(width, height) * 0.18) continue;
      const corner: Point = entering === 'v' ? [start[0], end[1]] : [end[0], start[1]];
      // A short diagonal above the body may be a lid/roof edge. The reference
      // topology decides whether upper bevels are safe to normalize.
      if (options?.preserveTopDiagonals && corner[1] <= top + height * 0.38) continue;
      if (Math.min(Math.abs(corner[0] - left), Math.abs(corner[0] - right)) > 0.75
        || (corner[1] > top + height * 0.38 && corner[1] < bottom - height * 0.38)) continue;
      replaced.set(i, corner);
      removed.add(nextIndex);
      changed = true;
    }
    if (!replaced.size) return subpath;
    const output = vertices.flatMap((vertex, index) => removed.has(index)
      ? [] : [replaced.get(index) || vertex]);
    return `M${format(output[0][0])} ${format(output[0][1])}${output.slice(1)
      .map(([x, y]) => ` L${format(x)} ${format(y)}`).join('')}${isClosed ? ' Z' : ''}`;
  });
  return changed ? result.join(' ') : null;
};

type SvgMatrixLike = Pick<DOMMatrix, 'a' | 'b' | 'c' | 'd' | 'e' | 'f'>;

/** Bakes the rendered SVG transform into path coordinates for design-tool paste. */
export const transformMasterGoPath = (value: string, matrix: SvgMatrixLike) => {
  const parsed = parseAdjustablePath(value);
  if (!parsed) return value;

  const transformPoint = ([x, y]: Point) => point(
    matrix.a * x + matrix.c * y + matrix.e,
    matrix.b * x + matrix.d * y + matrix.f
  );
  const scaleX = Math.hypot(matrix.a, matrix.b);
  const scaleY = Math.hypot(matrix.c, matrix.d);
  const rotation = Math.atan2(matrix.b, matrix.a) * 180 / Math.PI;
  const flipsSweep = matrix.a * matrix.d - matrix.b * matrix.c < 0;

  return parsed.map((command) => {
    const end = transformPoint(command.end);
    if (command.type === 'M' || command.type === 'L') {
      return `${command.type}${format(end[0])} ${format(end[1])}`;
    }
    if (command.type === 'A') {
      return `A${format(command.rx * scaleX)} ${format(command.ry * scaleY)} ${format(command.rotation + rotation)} ${command.largeArc} ${flipsSweep ? 1 - command.sweep : command.sweep} ${format(end[0])} ${format(end[1])}`;
    }
    if (command.type === 'C') {
      const control1 = transformPoint(command.control1);
      const control2 = transformPoint(command.control2);
      return `C${format(control1[0])} ${format(control1[1])} ${format(control2[0])} ${format(control2[1])} ${format(end[0])} ${format(end[1])}`;
    }
    if (command.type === 'Q') {
      const control = transformPoint(command.control);
      return `Q${format(control[0])} ${format(control[1])} ${format(end[0])} ${format(end[1])}`;
    }
    return 'Z';
  }).join(' ');
};

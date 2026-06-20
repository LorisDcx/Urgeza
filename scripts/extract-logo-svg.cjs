const fs = require('node:fs');
const zlib = require('node:zlib');

function extractStream(file, objectNumber) {
  const buffer = fs.readFileSync(file);
  const source = buffer.toString('latin1');
  const objectStart = source.indexOf(`${objectNumber} 0 obj`);
  if (objectStart < 0) throw new Error(`Object ${objectNumber} not found in ${file}`);

  const streamStart = source.indexOf('stream', objectStart);
  const dataStart = source.indexOf('\n', streamStart) + 1;
  const streamEnd = source.indexOf('endstream', dataStart);
  let dataEnd = streamEnd;

  if (source.charCodeAt(dataEnd - 1) === 10) dataEnd -= 1;
  if (source.charCodeAt(dataEnd - 1) === 13) dataEnd -= 1;

  return zlib.inflateSync(buffer.subarray(dataStart, dataEnd)).toString('utf8');
}

function pdfPathsToSvg(content, width, height, label) {
  let translateX = 0;
  let translateY = 0;
  const stack = [];
  const numbers = [];
  const paths = [];
  let d = '';
  let current = [0, 0];

  const tokens = content
    .replace(/%.*$/gm, '')
    .trim()
    .split(/\s+/);

  function isNumber(token) {
    return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(token);
  }

  function point(x, y) {
    return [
      Number((x + translateX).toFixed(3)),
      Number((height - (y + translateY)).toFixed(3)),
    ];
  }

  function flush(fill, stroke) {
    if (!d.trim()) return;

    paths.push(
      `<path d="${d.trim()}"${fill ? ' fill="currentColor" fill-rule="evenodd"' : ' fill="none"'}${
        stroke ? ' stroke="currentColor" stroke-width="0.283"' : ''
      }/>`,
    );
    d = '';
  }

  for (const token of tokens) {
    if (isNumber(token)) {
      numbers.push(Number(token));
      continue;
    }

    if (token === 'q') {
      stack.push([translateX, translateY]);
    } else if (token === 'Q') {
      [translateX, translateY] = stack.pop() || [0, 0];
    } else if (token === 'cm') {
      const [, , , , e, f] = numbers.slice(-6);
      translateX += e || 0;
      translateY += f || 0;
      numbers.length = 0;
    } else if (token === 'm') {
      const y = numbers.pop();
      const x = numbers.pop();
      const p = point(x, y);
      d += `M${p[0]} ${p[1]} `;
      current = [x, y];
      numbers.length = 0;
    } else if (token === 'l') {
      const y = numbers.pop();
      const x = numbers.pop();
      const p = point(x, y);
      d += `L${p[0]} ${p[1]} `;
      current = [x, y];
      numbers.length = 0;
    } else if (token === 'c') {
      const y3 = numbers.pop();
      const x3 = numbers.pop();
      const y2 = numbers.pop();
      const x2 = numbers.pop();
      const y1 = numbers.pop();
      const x1 = numbers.pop();
      const a = point(x1, y1);
      const b = point(x2, y2);
      const c = point(x3, y3);
      d += `C${a[0]} ${a[1]} ${b[0]} ${b[1]} ${c[0]} ${c[1]} `;
      current = [x3, y3];
      numbers.length = 0;
    } else if (token === 'y') {
      const y3 = numbers.pop();
      const x3 = numbers.pop();
      const y2 = numbers.pop();
      const x2 = numbers.pop();
      const a = point(current[0], current[1]);
      const b = point(x2, y2);
      const c = point(x3, y3);
      d += `C${a[0]} ${a[1]} ${b[0]} ${b[1]} ${c[0]} ${c[1]} `;
      current = [x3, y3];
      numbers.length = 0;
    } else if (token === 'v') {
      const y3 = numbers.pop();
      const x3 = numbers.pop();
      const y1 = numbers.pop();
      const x1 = numbers.pop();
      const a = point(x1, y1);
      const c = point(x3, y3);
      d += `C${a[0]} ${a[1]} ${c[0]} ${c[1]} ${c[0]} ${c[1]} `;
      current = [x3, y3];
      numbers.length = 0;
    } else if (token === 'h') {
      d += 'Z ';
      numbers.length = 0;
    } else if (token === 'f*' || token === 'f') {
      flush(true, false);
      numbers.length = 0;
    } else if (token === 'S') {
      flush(false, true);
      numbers.length = 0;
    } else {
      numbers.length = 0;
    }
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${label}" focusable="false">
  <g color="currentColor">
    ${paths.join('\n    ')}
  </g>
</svg>
`;
}

fs.writeFileSync(
  'theme/assets/urgeza-wordmark.svg',
  pdfPathsToSvg(extractStream('URGEZA - vectorisé.pdf', 8), 421.436, 181.032, 'URGEZA'),
);

fs.writeFileSync(
  'theme/assets/urgeza-ur-monogram.svg',
  pdfPathsToSvg(extractStream('ur casquette .pdf', 120), 322.484, 256.488, 'UR'),
);

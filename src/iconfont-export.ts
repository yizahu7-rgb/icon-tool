const formatCoordinate = (value: number) => {
  const rounded = Number(value.toFixed(3));
  return Object.is(rounded, -0) ? '0' : String(rounded);
};

const prepareVectorSourceSvg = (svgElement: SVGSVGElement) => {
  const source = svgElement.cloneNode(true) as SVGSVGElement;
  source.removeAttribute('id');
  source.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  source.setAttribute('fill', 'none');
  source.setAttribute('color', '#000000');
  source.setAttribute('stroke', '#000000');
  source.setAttribute('stroke-linecap', 'butt');
  source.setAttribute('stroke-linejoin', 'miter');
  source.setAttribute('stroke-miterlimit', '4');

  // Iconfont is monochrome. Normalize both color layers before the vector
  // union, while keeping the transparent TDesign placeholder fills invisible.
  source.querySelectorAll('[stroke]').forEach((element) => {
    const value = element.getAttribute('stroke')?.trim().toLowerCase();
    if (value && value !== 'none' && value !== 'transparent') element.setAttribute('stroke', '#000000');
  });
  source.querySelectorAll('[fill]').forEach((element) => {
    const value = element.getAttribute('fill')?.trim().toLowerCase();
    if (value && value !== 'none' && value !== 'transparent') element.setAttribute('fill', '#000000');
  });
  source.querySelectorAll('[opacity], [stroke-opacity], [fill-opacity]').forEach((element) => {
    element.removeAttribute('opacity');
    element.removeAttribute('stroke-opacity');
    element.removeAttribute('fill-opacity');
  });
  source.querySelectorAll('[clip-path]').forEach((element) => {
    const reference = /^url\(#([^)]*)\)$/.exec(element.getAttribute('clip-path') ?? '');
    if (reference && !Array.from(source.querySelectorAll('[id]')).some((node) => node.id === reference[1])) {
      element.removeAttribute('clip-path');
    }
  });
  source.querySelectorAll('[data-mastergo-editable-d], [data-mastergo-inside-stroke], [data-mastergo-stroke-width], [data-iconfont-outline-d]')
    .forEach((element) => {
      element.removeAttribute('data-mastergo-editable-d');
      element.removeAttribute('data-mastergo-inside-stroke');
      element.removeAttribute('data-mastergo-stroke-width');
      element.removeAttribute('data-iconfont-outline-d');
    });
  return new XMLSerializer().serializeToString(source);
};

export async function serializeIconfontSvg(svgElement: SVGSVGElement, outputSize: number) {
  const exactOutline = svgElement.querySelector('[data-iconfont-outline-d]')?.getAttribute('data-iconfont-outline-d');
  if (exactOutline) {
    const viewBox = svgElement.getAttribute('viewBox') || `0 0 ${outputSize} ${outputSize}`;
    const size = formatCoordinate(outputSize);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${viewBox}"><path d="${exactOutline}" fill="#000000" fill-rule="nonzero"/></svg>`;
  }

  // Expand the original SVG paths directly. Rasterizing to a 256px canvas and
  // tracing pixel edges turned curves and diagonals into permanent stair steps.
  const { outlineSvg } = await import('unstroke');
  const outlined = outlineSvg(prepareVectorSourceSvg(svgElement), {
    fill: '#000000',
    precision: 4,
    strict: true
  });
  const document = new DOMParser().parseFromString(outlined, 'image/svg+xml');
  const pathData = document.querySelector('path')?.getAttribute('d');
  if (document.querySelector('parsererror') || !pathData) throw new Error('没有检测到可导出的图形');

  const size = formatCoordinate(outputSize);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><path d="${pathData}" fill="#000000" fill-rule="nonzero"/></svg>`;
}

export function saveDownloadBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Keep large ZIP object URLs alive until the browser has started saving them.
  window.setTimeout(() => URL.revokeObjectURL(url), 60_000);
}

export function saveIconfontSvg(svgData: string, fileName: string) {
  saveDownloadBlob(new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' }), fileName);
}

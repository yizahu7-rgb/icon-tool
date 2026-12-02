export async function createIconfontArchive(files: Record<string, string>): Promise<Uint8Array> {
  if (!Object.keys(files).length) throw new Error('没有可下载的图标');
  const { strToU8, zipSync } = await import('fflate');
  const entries = Object.fromEntries(
    Object.entries(files).map(([name, svg]) => [name, strToU8(svg)])
  );
  return zipSync(entries, { level: 0 });
}

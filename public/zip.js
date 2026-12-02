// Uncompressed ZIP entries keep the exporter dependency-free and work offline.
const crcTable = Uint32Array.from({ length: 256 }, (_, byte) => {
  for (let i = 0; i < 8; i++)
    byte = byte & 1 ? (byte >>> 1) ^ 0xedb88320 : byte >>> 1;
  return byte >>> 0;
});
function crc32(buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) crc = (crc >>> 8) ^ crcTable[(crc ^ byte) & 255];
  return (crc ^ 0xffffffff) >>> 0;
}
function header(size, signature) {
  const bytes = new Uint8Array(size),
    view = new DataView(bytes.buffer);
  view.setUint32(0, signature, true);
  return {
    bytes,
    u16: (off, n) => view.setUint16(off, n, true),
    u32: (off, n) => view.setUint32(off, n, true),
  };
}
export function zipBytes(files) {
  const local = [],
    central = [],
    enc = new TextEncoder();
  let offset = 0,
    directorySize = 0;
  for (const [path, text] of Object.entries(files)) {
    const name = enc.encode(path),
      data = text instanceof Uint8Array ? text : enc.encode(text),
      crc = crc32(data);
    const item = header(30, 0x04034b50);
    item.u16(4, 20);
    item.u16(6, 0x800);
    item.u16(12, 33);
    item.u32(14, crc);
    item.u32(18, data.length);
    item.u32(22, data.length);
    item.u16(26, name.length);
    local.push(item.bytes, name, data);
    const entry = header(46, 0x02014b50);
    entry.u16(4, 20);
    entry.u16(6, 20);
    entry.u16(8, 0x800);
    entry.u16(14, 33);
    entry.u32(16, crc);
    entry.u32(20, data.length);
    entry.u32(24, data.length);
    entry.u16(28, name.length);
    entry.u32(42, offset);
    central.push(entry.bytes, name);
    offset += 30 + name.length + data.length;
    directorySize += 46 + name.length;
  }
  const end = header(22, 0x06054b50),
    count = Object.keys(files).length;
  end.u16(8, count);
  end.u16(10, count);
  end.u32(12, directorySize);
  end.u32(16, offset);
  const archive = new Uint8Array(offset + directorySize + end.bytes.length);
  let position = 0;
  for (const part of [...local, ...central, end.bytes]) {
    archive.set(part, position);
    position += part.length;
  }
  return archive;
}
export function zip(files) {
  return new Blob([zipBytes(files)], { type: "application/zip" });
}

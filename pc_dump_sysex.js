export function makeProgBankBulkDumpSysEx(drumSetNo, noteNo, partNo) {
	console.assert(0 <= drumSetNo && drumSetNo < 28);
	console.assert(0 <= noteNo && noteNo < 128);
	console.assert(0 <= partNo && partNo < 16);

	const romAddr = 0x038080 + 1164 * drumSetNo + 2 * noteNo;
	const offset = romAddr - 0x030000;
	const bankNo = Math.trunc(offset / (2 * 128));
	console.assert(0 <= bankNo && bankNo < 256);
	const progNo = offset % (2 * 128) / 2;
	console.assert(0 <= progNo && progNo < 128);

	const blockNo = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0, 10, 11, 12, 13, 14, 15][partNo];
	console.assert(0 <= blockNo && blockNo < 16);
	const dumpAddr = (0x0048 + 112 * blockNo) * 2;
	console.assert(0x0000 <= dumpAddr && dumpAddr < 0x3fff);

	const bytes = [0xf0, 0x41, 0x10, 0x42, 0x12, 0x48, dumpAddr >> 7, dumpAddr & 0x7f, bankNo >> 4, bankNo & 0x0f, progNo >> 4, progNo & 0x0f, -1, 0xf7];
	bytes[bytes.length - 2] = (0x80 - bytes.slice(5, -2).reduce((p, c) => p + c, 0) % 0x80) % 0x80;
	console.assert(bytes.every((e) => (0x00 <= e && e <= 0xff)));
	console.assert(bytes.slice(1, -1).every((e) => (0x00 <= e && e <= 0x7f)));

	return bytes;
}

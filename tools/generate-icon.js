'use strict';

/**
 * Generates resources/icon.png from scratch using only Node's built-in zlib —
 * no ImageMagick/Inkscape/sharp available in this environment. The design
 * mirrors resources/icon.svg (a circle with a horizontal bar) as a solid,
 * marketplace-ready 256x256 PNG.
 */

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const SIZE = 256;
const CENTER = SIZE / 2;
const OUTER_RADIUS = 112;
const RING_THICKNESS = 16;
const BAR_HALF_WIDTH = 54;
const BAR_HALF_HEIGHT = 15;

const BACKGROUND = [0, 0, 0, 0];
const RING_COLOR = [20, 184, 138, 255];
const FILL_COLOR = [16, 124, 95, 255];
const BAR_COLOR = [255, 255, 255, 255];

function pixelAt(x, y) {

	const dx = x - CENTER + 0.5;
	const dy = y - CENTER + 0.5;
	const distance = Math.sqrt(dx * dx + dy * dy);

	if (distance <= OUTER_RADIUS && distance >= OUTER_RADIUS - RING_THICKNESS) {
		return RING_COLOR;
	}

	if (distance < OUTER_RADIUS - RING_THICKNESS) {

		const insideBar =
			Math.abs(dx) <= BAR_HALF_WIDTH &&
			Math.abs(dy) <= BAR_HALF_HEIGHT;

		return insideBar ? BAR_COLOR : FILL_COLOR;

	}

	return BACKGROUND;

}

function buildRawPixels() {

	const stride = SIZE * 4 + 1;
	const raw = Buffer.alloc(stride * SIZE);

	for (let y = 0; y < SIZE; y++) {

		const rowStart = y * stride;
		raw[rowStart] = 0; // no filter

		for (let x = 0; x < SIZE; x++) {

			const [r, g, b, a] = pixelAt(x, y);
			const offset = rowStart + 1 + x * 4;

			raw[offset] = r;
			raw[offset + 1] = g;
			raw[offset + 2] = b;
			raw[offset + 3] = a;

		}

	}

	return raw;

}

function crc32(buffer) {

	let crc = 0xFFFFFFFF;

	for (let i = 0; i < buffer.length; i++) {

		crc ^= buffer[i];

		for (let bit = 0; bit < 8; bit++) {
			crc = (crc >>> 1) ^ (0xEDB88320 & -(crc & 1));
		}

	}

	return (crc ^ 0xFFFFFFFF) >>> 0;

}

function chunk(type, data) {

	const typeBuffer = Buffer.from(type, 'ascii');
	const length = Buffer.alloc(4);
	length.writeUInt32BE(data.length, 0);

	const crcInput = Buffer.concat([typeBuffer, data]);
	const crcBuffer = Buffer.alloc(4);
	crcBuffer.writeUInt32BE(crc32(crcInput), 0);

	return Buffer.concat([length, typeBuffer, data, crcBuffer]);

}

function buildPng() {

	const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

	const ihdrData = Buffer.alloc(13);
	ihdrData.writeUInt32BE(SIZE, 0);
	ihdrData.writeUInt32BE(SIZE, 4);
	ihdrData[8] = 8; // bit depth
	ihdrData[9] = 6; // color type RGBA
	ihdrData[10] = 0;
	ihdrData[11] = 0;
	ihdrData[12] = 0;

	const ihdr = chunk('IHDR', ihdrData);

	const raw = buildRawPixels();
	const compressed = zlib.deflateSync(raw, { level: 9 });
	const idat = chunk('IDAT', compressed);

	const iend = chunk('IEND', Buffer.alloc(0));

	return Buffer.concat([signature, ihdr, idat, iend]);

}

const outputPath = path.join(__dirname, '..', 'resources', 'icon.png');

fs.writeFileSync(outputPath, buildPng());

console.log(`Wrote ${outputPath}`);

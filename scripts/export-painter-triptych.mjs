import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../public/images", import.meta.url));
const output = process.argv[2];
const selectedPoster = process.argv[3];
const placements = JSON.parse(
  fs.readFileSync(path.join(root, "goodbye-lenny/final-placements.json")),
).placements;
(async () => {
  if (output) fs.mkdirSync(output, { recursive: true });
  for (const [index, name] of ["02", "01", "05"].entries()) {
    if (selectedPoster && name !== selectedPoster) continue;
    const photo = fs
      .readFileSync(path.join(root, `goodbye-lenny/${name}.jpg`))
      .toString("base64");
    const p = placements.find((p) => p.name === name);
    const layer = p
      ? `<image x="${p.x}" y="${p.y}" width="${p.width}" height="${p.width * p.ratio}" href="data:image/png;base64,${fs.readFileSync(path.join(root, p.asset)).toString("base64")}"/>`
      : "";
    const text = [
      "a film by Luke David Foster",
      "starring Michael Pezzuto",
      "December 20, 2026",
    ][index];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="816" height="1446" viewBox="0 0 816 1446"><rect width="816" height="1446" fill="white"/><svg x="3" y="3" width="810" height="1440" overflow="hidden"><image width="810" height="1440" preserveAspectRatio="${name === "01" ? "xMidYMid" : "xMidYMin"} slice" href="data:image/jpeg;base64,${photo}"/></svg>${layer}<text x="408" y="${name === "05" ? 1384 : 1396}" fill="white" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="32" font-weight="400">${text}</text></svg>`;
    const png = await sharp(Buffer.from(svg), { density: 216 })
      .withMetadata({ density: 300 })
      .png({ compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync(path.join(root, `goodbye-lenny/${name}-final.png`), png);
    if (output) {
      fs.writeFileSync(path.join(output, `thepainter${index + 1}.png`), png);
      await sharp(png)
        .flatten({ background: "#fff" })
        .withMetadata({ density: 300 })
        .jpeg({ quality: 100, chromaSubsampling: "4:4:4" })
        .toFile(path.join(output, `thepainter${index + 1}.jpg`));
    }
    console.log(`${index + 1}: ${name}, 2448 x 4338`);
  }
})().catch((error) => {
  console.error(error);
  process.exit(1);
});

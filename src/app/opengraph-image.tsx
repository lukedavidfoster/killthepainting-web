import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt =
  "Kill the Painting — starring Michael Pezzuto, a film by Luke David Foster";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function artwork(file: string) {
  const bytes = await readFile(path.join(process.cwd(), "public/images", file));
  return "data:image/png;base64," + bytes.toString("base64");
}

export default async function Image() {
  const [still, logo] = await Promise.all([
    artwork("movie-stills/06.png"),
    artwork("title-treatment.png"),
  ]);

  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        height: "100%",
        background: "white",
        padding: 7,
        paddingBottom: 0,
        fontSize: 32,
      }}
    >
      <div
        style={{
          display: "flex",
          position: "relative",
          width: 1186,
          height: 578,
          overflow: "hidden",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <img
          alt=""
          src={still}
          width={1186}
          height={667}
          style={{ position: "absolute", top: -44, left: 0 }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            backgroundImage:
              "linear-gradient(to right, rgba(0,0,0,0.4), transparent 60%)",
          }}
        />
        <img
          alt=""
          src={logo}
          width={463}
          height={454}
          style={{ position: "absolute", left: 59, top: 62 }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 115,
            backgroundImage: "linear-gradient(to bottom, transparent, rgba(0,0,0,0.58))",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: 0,
            height: 45,
            display: "flex",
            alignItems: "center",
            color: "white",
          }}
        >
          starring Michael Pezzuto
        </div>
      </div>
      <div style={{ display: "flex", height: 45, alignItems: "center", color: "black" }}>
        a film by Luke David Foster
      </div>
    </div>,
    size,
  );
}

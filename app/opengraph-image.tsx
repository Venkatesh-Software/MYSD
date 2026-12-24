import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export const alt = site.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const png = async (file: string) =>
  `data:image/png;base64,${(await readFile(join(process.cwd(), "public/brand", file))).toString("base64")}`;

// next/og cannot join Devanagari letters correctly, so the name is a ready made picture (og_name.png).
export default async function OgImage() {
  const [chinh, name] = await Promise.all([png("mahesh_chinh_og.png"), png("og_name.png")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 60px", background: "#FFF7EC", borderBottom: "18px solid #F2A900" }}>
        <div style={{ display: "flex", background: "#fff", borderRadius: 999, padding: 14, border: "6px solid #F2A900" }}>
          <img src={chinh} width={380} height={380} alt="" />
        </div>
        <img src={name} width={600} height={400} alt="" />
      </div>
    ),
    size,
  );
}

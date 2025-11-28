// app/api/ppdb/route.js
import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(req) {
  try {
    // parse multipart/form-data via standard formData() (works in Node Next.js)
    const formData = await req.formData();
    // extract text fields
    const fields = {};
    for (const pair of formData.entries()) {
      const [key, value] = pair;
      // if value is a File -> handle later
      if (typeof value === "string") fields[key] = value;
      else if (value && value instanceof File) {
        // skip here; we'll read files below by name
      }
    }

    // ensure folders exist
    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(uploadsDir))
      fs.mkdirSync(uploadsDir, { recursive: true });
    if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

    // helper save file
    async function saveFile(file, subfolder = "") {
      const arrayBuffer = await file.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      const ext = (file.name && path.extname(file.name)) || "";
      const filename = `${Date.now()}-${Math.random()
        .toString(36)
        .slice(2, 8)}${ext}`;
      const destFolder = subfolder
        ? path.join(uploadsDir, subfolder)
        : uploadsDir;
      if (!fs.existsSync(destFolder))
        fs.mkdirSync(destFolder, { recursive: true });
      const filepath = path.join(destFolder, filename);
      await fs.promises.writeFile(filepath, buffer);
      // return relative public path
      return `/uploads/${subfolder ? subfolder + "/" : ""}${filename}`;
    }

    // read files from formData
    const foto = formData.get("foto");
    const kk = formData.get("kk");
    const akta = formData.get("akta");

    const saved = {};
    if (
      foto &&
      typeof foto !== "string" &&
      typeof foto.arrayBuffer === "function"
    ) {
      saved.foto = await saveFile(foto, "foto");
    }
    if (kk && typeof kk !== "string" && typeof kk.arrayBuffer === "function") {
      saved.kk = await saveFile(kk, "kk");
    }
    if (
      akta &&
      typeof akta !== "string" &&
      typeof akta.arrayBuffer === "function"
    ) {
      saved.akta = await saveFile(akta, "akta");
    }

    // collect other fields manually (formData.entries already iterated but we re-iterate)
    const data = {};
    for (const [k, v] of formData.entries()) {
      if (typeof v === "string") data[k] = v;
    }

    // generate registration number
    const no_pendaftaran = `PPDB-${Date.now()}-${
      Math.floor(Math.random() * 9000) + 1000
    }`;

    const record = {
      no_pendaftaran,
      created_at: new Date().toISOString(),
      data,
      files: saved,
      status: "diproses",
    };

    // save to data/ppdb.json (append)
    const dbPath = path.join(dataDir, "ppdb.json");
    let arr = [];
    if (fs.existsSync(dbPath)) {
      const txt = await fs.promises.readFile(dbPath, "utf8");
      try {
        arr = JSON.parse(txt || "[]");
      } catch (_) {
        arr = [];
      }
    }
    arr.push(record);
    await fs.promises.writeFile(dbPath, JSON.stringify(arr, null, 2), "utf8");

    return NextResponse.json(
      { message: "Pendaftaran berhasil", data: record },
      { status: 201 }
    );
  } catch (err) {
    console.error("API /api/ppdb error:", err);
    return NextResponse.json(
      { message: "Server error", error: String(err) },
      { status: 500 }
    );
  }
}

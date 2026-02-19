import fs from "fs";
import path from "path";

const ES_DIR = path.join(process.cwd(), "content/posts/es");
const EN_DIR = path.join(process.cwd(), "content/posts/en");

if (!fs.existsSync(EN_DIR)) {
  fs.mkdirSync(EN_DIR, { recursive: true });
}

async function translateText(text: string): Promise<string> {
  const res = await fetch("https://translate.argosopentech.com/translate", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      q: text,
      source: "es",
      target: "en",
      format: "text",
    }),
  });

  const raw = await res.text();

  try {
    const data = JSON.parse(raw);

    if (!data.translatedText) {
      throw new Error("Invalid translation response");
    }

    return data.translatedText;

  } catch (err) {
    console.error("Invalid response from LibreTranslate:");
    console.error(raw.slice(0, 500));
    throw err;
  }
}


async function translateFile(filename: string) {
  const esPath = path.join(ES_DIR, filename);
  const enPath = path.join(EN_DIR, filename);

  if (fs.existsSync(enPath)) {
    console.log(`✓ Already translated: ${filename}`);
    return;
  }

  console.log(`Translating: ${filename}`);

  const content = fs.readFileSync(esPath, "utf8");

  const translated = await translateText(content);

  fs.writeFileSync(enPath, translated);

  console.log(`✓ Created: ${enPath}`);
}

async function main() {
  const files = fs.readdirSync(ES_DIR).filter(f => f.endsWith(".mdx"));

  for (const file of files) {
    await translateFile(file);
  }

  console.log("Done");
}

main();

import path from "node:path";
import fs from "fs";
import { generateMarkdown } from "./lib/generator/generateMarkdown.js";
import { config } from "./requirements.config.js";
import { styleText } from "node:util";

function generate() {
  const doc = config;

  const markdownContent = generateMarkdown(doc);

  const __filename = import.meta.filename;
  const outputPath = path.join(__filename, '../../REQUIREMENTS.md');

  try {
    fs.writeFileSync(outputPath, markdownContent, 'utf8');

    process.stdout.write(styleText(
      ["green"],
      `\n✅ Success: 生成が完了しました。\n  -> ${outputPath}\n\n`
    ));
  } catch (err) {
    process.stdout.write(styleText(
      ["red", "bold"],
      `\n❌ Error: ファイルの書き出しに失敗しました。\n\n`
    ));
    process.stdout.write(styleText(
      ["bgRed", "white"],
      `${err}`
    ));
  }
}

generate();

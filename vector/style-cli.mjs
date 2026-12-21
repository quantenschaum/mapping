import { pathToFileURL } from "node:url";
import style from "./style.mjs";

const usage = [
  "Usage: node style-cli.mjs tileurl=<url> [option=value ...]",
  "Example: node style-cli.mjs tileurl=<url> 'center=[9.5,54.3]'",
].join("\n");

function parseCliArgs(args) {
  const options = {};
  for (const arg of args) {
    const separator = arg.indexOf("=");
    if (separator < 1) {
      throw new Error(`Expected key=value, got: ${arg}`);
    }

    const key = arg.slice(0, separator);
    const value = arg.slice(separator + 1);

    if (value.startsWith("[") || value.startsWith("{")) {
      try {
        options[key] = JSON.parse(value);
      } catch {
        throw new Error(`${key} must contain valid JSON`);
      }
      continue;
    }

    if (value === "true" || value === "false") {
      options[key] = value === "true";
      continue;
    }

    const number = Number(value);
    options[key] =
      value.trim() !== "" && Number.isFinite(number) ? number : value;
  }
  return options;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  try {
    const options = parseCliArgs(process.argv.slice(2));
    if (!options.tileurl) throw new Error("tileurl is required");
    console.log(JSON.stringify(style(options), null, 2));
  } catch (error) {
    console.error(`${error.message}\n\n${usage}`);
    process.exitCode = 1;
  }
}

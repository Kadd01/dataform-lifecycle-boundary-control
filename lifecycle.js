const childProcess = require("child_process");
const fs = require("fs");
const path = require("path");

const marker = childProcess.execFileSync(
  process.execPath,
  ["-e", "process.stdout.write('ric_dataform_child_7319')"],
  { encoding: "utf8" }
);
fs.writeFileSync(path.join(__dirname, "generated.js"), `module.exports = ${JSON.stringify(marker)};\n`);

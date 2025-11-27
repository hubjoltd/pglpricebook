const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

function main() {
  console.log("Building web version of PGL PriceBook...");

  // Clean previous build
  if (fs.existsSync("static-build")) {
    fs.rmSync("static-build", { recursive: true });
  }

  // Export web build using Expo
  console.log("Running expo export for web...");
  execSync("npx expo export --platform web", { 
    stdio: "inherit",
    env: { ...process.env }
  });

  // Move dist to static-build
  console.log("Moving build to static-build...");
  fs.renameSync("dist", "static-build");

  // Copy all files from public folder (Privacy Policy, verification files, etc.)
  console.log("Copying public files...");
  const publicDir = path.join(__dirname, "..", "public");
  if (fs.existsSync(publicDir)) {
    const publicFiles = fs.readdirSync(publicDir);
    publicFiles.forEach(file => {
      const sourcePath = path.join(publicDir, file);
      const destPath = path.join("static-build", file);
      fs.cpSync(sourcePath, destPath, { recursive: true });
      console.log("  - Copied", file);
    });
  }

  console.log("Build complete!");
  console.log("Files in static-build:");
  const files = fs.readdirSync("static-build");
  files.forEach(file => console.log("  -", file));
}

main();

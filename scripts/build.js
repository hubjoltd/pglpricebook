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

  // Copy static pages from public folder (Privacy Policy, etc.)
  console.log("Copying static pages...");
  const publicDir = path.join(__dirname, "..", "public");
  if (fs.existsSync(publicDir)) {
    // Copy privacy-policy folder
    const privacySource = path.join(publicDir, "privacy-policy");
    const privacyDest = path.join("static-build", "privacy-policy");
    if (fs.existsSync(privacySource)) {
      fs.cpSync(privacySource, privacyDest, { recursive: true });
      console.log("  - Copied privacy-policy to /privacy-policy/");
    }
  }

  console.log("Build complete!");
  console.log("Files in static-build:");
  const files = fs.readdirSync("static-build");
  files.forEach(file => console.log("  -", file));
}

main();

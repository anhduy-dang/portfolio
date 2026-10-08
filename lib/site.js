import fs from "node:fs";
import path from "node:path";

// Nếu có public/logo.png thì dùng nó, nếu không dùng logo chữ tạm logo.svg
export function getLogoSrc() {
  const hasPng = fs.existsSync(path.join(process.cwd(), "public", "logo.png"));
  return hasPng ? "/logo.png" : "/logo.svg";
}

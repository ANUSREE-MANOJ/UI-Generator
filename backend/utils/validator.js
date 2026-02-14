import { ALLOWED_COMPONENTS } from "./whitelist.js";

export function validateGeneratedCode(code) {
  for (let comp of ALLOWED_COMPONENTS) {
    if (code.includes(`<${comp}`)) {
      return true;
    }
  }
  return false;
}

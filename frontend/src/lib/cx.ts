// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/** Join class names, dropping falsy parts. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

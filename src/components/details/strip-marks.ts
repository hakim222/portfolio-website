export function stripMarks(text: string) {
  return text.replace(/['’.,:]/g, "");
}

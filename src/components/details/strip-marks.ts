/**
 * Removes the small marks that change meaning: punctuation, and in Japanese
 * also dakuten and handakuten.
 */
export function stripMarks(text: string) {
  return text
    .normalize("NFD")
    .replace(/[\u3099\u309A]/g, "")
    .normalize("NFC")
    .replace(/['’.,:、。・]/g, "");
}

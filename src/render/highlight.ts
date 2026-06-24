/**
 * Minimal, language-agnostic syntax highlighter for code blocks.
 *
 * A single tokenizer pass colors comments, strings, numbers and a generic set
 * of keywords (covers JS/TS, Python, Rust, Go, C-like, ...). It is intentionally
 * simple - for precise per-language highlighting, swap this for highlight.js or
 * shiki and map their token classes to colors.
 */

export interface CodeRun {
  text: string;
  color: string;
}

// One Dark-ish palette.
const C = {
  comment: "#7f848e",
  string: "#98c379",
  number: "#d19a66",
  keyword: "#c678dd",
  builtin: "#56b6c2",
  text: "#d7dae0",
};

const KEYWORDS = new Set([
  "const", "let", "var", "function", "fn", "func", "def", "return", "if", "else",
  "elif", "for", "while", "do", "switch", "case", "break", "continue", "class",
  "struct", "enum", "interface", "type", "trait", "impl", "import", "from",
  "export", "package", "use", "mod", "pub", "new", "delete", "this", "self",
  "super", "async", "await", "yield", "try", "catch", "except", "finally",
  "throw", "raise", "with", "as", "in", "of", "is", "not", "and", "or", "true",
  "false", "null", "nil", "none", "undefined", "void", "int", "float", "bool",
  "string", "str", "char", "double", "long", "static", "public", "private",
  "protected", "final", "abstract", "extends", "implements", "match", "where",
  "go", "defer", "chan", "map", "lambda", "print", "println", "echo",
]);

const TOKEN =
  /(\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|(\b\d[\d_]*(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)/g;

export function highlight(code: string): CodeRun[] {
  const runs: CodeRun[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(code))) {
    if (m.index > last) runs.push({ text: code.slice(last, m.index), color: C.text });
    let color = C.text;
    if (m[1] !== undefined) color = C.comment;
    else if (m[2] !== undefined) color = C.string;
    else if (m[3] !== undefined) color = C.number;
    else if (m[4] !== undefined) color = KEYWORDS.has(m[4]) ? C.keyword : C.text;
    runs.push({ text: m[0], color });
    last = TOKEN.lastIndex;
  }
  if (last < code.length) runs.push({ text: code.slice(last), color: C.text });
  return runs;
}

export const CODE_BG = "#1e2128";
export const CODE_TEXT = C.text;

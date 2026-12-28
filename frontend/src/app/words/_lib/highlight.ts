// A very small syntax highlighter for the snippets on /words. It knows just
// enough TSX and CSS to tell comments, strings, keywords, tag names and
// numbers apart. That maps onto the three tones the site has anyway.

export type TokenKind = 'c' | 's' | 'k' | 't' | 'n'
export type Token = { text: string; kind?: TokenKind }

const KEYWORDS = new Set([
  'import', 'from', 'export', 'default', 'function', 'return', 'const', 'let', 'var', 'if', 'else', 'for',
  'while', 'new', 'await', 'async', 'type', 'interface', 'typeof', 'null', 'undefined', 'true', 'false',
])

// Order matters: at any position the first alternative that matches wins.
const PATTERN = new RegExp(
  [
    /(\{\/\*[\s\S]*?\*\/\}|\/\*[\s\S]*?\*\/|\/\/[^\n]*)/.source, // 1 comment
    /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/.source, // 2 string
    /(<\/?)([A-Za-z][\w.]*)/.source, // 3 "<" or "</", 4 tag name
    /(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|ch|vh|vw|ms|s|%)?)/.source, // 5 number / hex color
    /([A-Za-z_$][\w$]*)/.source, // 6 word
  ].join('|'),
  'g',
)

export function highlight(code: string): Token[] {
  const tokens: Token[] = []
  const push = (text: string, kind?: TokenKind) => {
    if (!text) return
    const last = tokens[tokens.length - 1]
    if (last && last.kind === kind) last.text += text
    else tokens.push({ text, kind })
  }

  let cursor = 0
  PATTERN.lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = PATTERN.exec(code))) {
    push(code.slice(cursor, match.index))
    if (match[1]) push(match[1], 'c')
    else if (match[2]) push(match[2], 's')
    else if (match[4]) {
      push(match[3])
      push(match[4], 't')
    } else if (match[5]) push(match[5], 'n')
    else if (match[6]) push(match[6], KEYWORDS.has(match[6]) ? 'k' : undefined)
    cursor = match.index + match[0].length
  }
  push(code.slice(cursor))
  return tokens
}

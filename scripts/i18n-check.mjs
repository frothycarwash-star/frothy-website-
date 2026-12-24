// Lists English text in src/ that has no translation: `npm run i18n:check`.
// Reads string literals and JSX text, so it covers text that only appears
// after a click (booking form, menus), which prerendering never sees.
import fs from 'node:fs'
import path from 'node:path'
import ts from 'typescript'

const ROOT = path.resolve(import.meta.dirname, '..')
const SKIP = /components\/ui\/|\.test\.|src\/i18n\/|lib\/|hooks\/use-mobile|main\.tsx/
const ENTITIES = { amp: '&', middot: '·', copy: '©', ldquo: '“', rdquo: '”', apos: "'", quot: '"', nbsp: '\u00a0', mdash: '—', ndash: '–', rsquo: '’', trade: '™' }
const IGNORED_PROPS = /^(className|key|href|to|src|srcSet|sizes|type|id|target|rel|icon|image|heroImage|slug|canonical|ogImage|path|before|after|color|headerBg|accentColor|badgeBg|badgeText|url|viewBox|fill|d|loading|fetchPriority|method|dir|value|ssrKey|role|aria-hidden|data-.*|.*Link|style|gradient|bg|border|author)$/

function jsxText(raw) {
  const lines = raw.split(/\r?\n/)
  const kept = lines
    .map((l, i) => {
      if (i > 0) l = l.replace(/^[ \t]+/, '')
      if (i < lines.length - 1) l = l.replace(/[ \t]+$/, '')
      return l
    })
    .filter(Boolean)
    .join(' ')
  return kept
}

const decode = (s) => s.replace(/&(\w+);/g, (m, e) => ENTITIES[e] ?? m)

const looksLikeText = (s) =>
  /[A-Za-z]{2}/.test(s) &&
  !/^(https?:|tel:|mailto:|\/|#|@|\.\/|\.\.\/)/.test(s) &&
  !/\b(px|py|text|bg|flex|w|h|gap|rounded|border|hover|font)-[\w[]/.test(s) &&
  (/[A-Z]/.test(s) || /\s/.test(s))

export function extract() {
  const found = new Map()
  const add = (text, file) => {
    const core = decode(text).trim()
    if (looksLikeText(core) && !found.has(core)) found.set(core, file)
  }
  for (const rel of fs.globSync('src/**/*.{ts,tsx}', { cwd: ROOT })) {
    if (SKIP.test(rel)) continue
    const source = ts.createSourceFile(rel, fs.readFileSync(path.join(ROOT, rel), 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
    const visit = (node) => {
      if (ts.isImportDeclaration(node) || ts.isTypeNode(node) || ts.isInterfaceDeclaration(node)) return
      if ((ts.isJsxAttribute(node) || ts.isPropertyAssignment(node)) && IGNORED_PROPS.test(node.name.getText().replace(/['"]/g, ''))) return
      if (ts.isCallExpression(node) && /^(console\.|fetch|document\.|setMeta|setLink|import)/.test(node.expression.getText())) return
      if (ts.isJsxText(node)) add(jsxText(node.text), rel)
      else if (ts.isStringLiteralLike(node)) add(node.text, rel)
      else if (ts.isTemplateExpression(node)) add([node.head.text, ...node.templateSpans.map((s) => '${}' + s.literal.text)].join(''), rel)
      ts.forEachChild(node, visit)
    }
    visit(source)
  }
  return found
}

if (process.argv[1] === import.meta.filename) {
  const ignore = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'src/i18n/ignore.json'), 'utf8')))
  let missing = 0
  for (const code of ['es', 'pt', 'ru', 'he']) {
    const dict = JSON.parse(fs.readFileSync(path.join(ROOT, `src/i18n/locales/${code}.json`), 'utf8'))
    for (const [text, file] of extract()) {
      if (text in dict || ignore.has(text)) continue
      let i = 0
      if (text.replace(/\d+(?:[.,]\d+)*/g, () => `{${i++}}`) in dict) continue
      missing++
      console.log(`[${code}] ${file}: ${JSON.stringify(text)}`)
    }
  }
  console.log(missing ? `\n${missing} untranslated` : 'All text is translated.')
  process.exitCode = missing ? 1 : 0
}

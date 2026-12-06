import { error } from "node:console";
import { readdirSync, readFileSync } from "node:fs";
import process from "node:process";
import postcss from "postcss";
import ts from "typescript";

const themeFiles = new Set(["src/styles/theme.css", "src/components/layout/site-footer.css"]);
const showcaseFile = "src/app/design-system/showcase.tsx";
const paletteRef = /--palette-/i;
const literalColor = /#[a-f\d]{3,8}\b|\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|device-cmyk|light-dark)\(/i;
const colorProperty = /color|background|border|outline|fill|stroke|shadow|filter|^--/i;
const colorUtility = /(?:^|[\s:])!?(?:bg|text|border(?:-[xysetrbl])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|decoration|caret|accent|divide(?:-[xy])?|shadow|inset-shadow|drop-shadow|placeholder)-(?:[a-z]+-\d{2,3}|black|white)(?:\/[\d.[\]%]+)?!?(?=$|[\s"'`])/i;
const arbitraryUtility = /(?:^|[\s:])!?([\w-]*)\[([^\]]+)\]/g;
const colorUtilityPrefix = /^(?:bg|text|border|ring|outline|fill|stroke|from|via|to|decoration|caret|accent|divide|shadow|inset-shadow|drop-shadow|placeholder)(?:-|$)/i;
const tailwindPaletteRef = /--color-(?:red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose|slate|gray|zinc|neutral|stone|taupe|mauve|mist|olive|black|white)(?:-\d{2,3})?\b/i;
const namedColors = new Set((
  "aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan " +
  "darkblue darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet deeppink deepskyblue dimgray dimgrey dodgerblue " +
  "firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender lavenderblush lawngreen lemonchiffon " +
  "lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey lightsteelblue lightyellow lime limegreen linen magenta maroon " +
  "mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid " +
  "palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple rebeccapurple red rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white whitesmoke yellow yellowgreen"
).split(" "));

function hasColor(value) {
  const css = value.replace(/\burl\([^)]*\)|"[^"]*"|'[^']*'/gi, "");
  return literalColor.test(css) || (css.match(/[\w-]+/g) ?? []).some((word) => namedColors.has(word.toLowerCase()));
}

function hasPaletteUtility(value) {
  return colorUtility.test(value) || [...value.matchAll(arbitraryUtility)].some(([, prefix, arbitrary]) => {
    if (colorUtilityPrefix.test(prefix)) return hasColor(arbitrary) || tailwindPaletteRef.test(arbitrary);
    const separator = arbitrary.indexOf(":");
    return !prefix && separator > 0 && colorProperty.test(arbitrary.slice(0, separator))
      && (hasColor(arbitrary.slice(separator + 1)) || tailwindPaletteRef.test(arbitrary));
  });
}

function belongsToTheme(node) {
  for (let parent = node.parent; parent; parent = parent.parent) {
    if (parent.type === "atrule" && parent.name === "theme") return true;
    if (parent.type === "atrule" && parent.name === "layer" && parent.params === "theme") return true;
  }
  return false;
}

let violations = 0;

function report(file, line, value) {
  error(file + ":" + line + " use a semantic UI color token instead of " + value);
  violations++;
}

for (const entry of readdirSync("src", { recursive: true })) {
  if (!/\.(?:css|tsx?)$/.test(entry)) continue;
  const file = "src/" + entry.replaceAll("\\", "/");
  const source = readFileSync(file, "utf8");

  if (file.endsWith(".css")) {
    const css = postcss.parse(source, { from: file });
    css.walkDecls((declaration) => {
      if (themeFiles.has(file) && belongsToTheme(declaration)) return;
      const { prop, value } = declaration;
      if (paletteRef.test(prop + value) || tailwindPaletteRef.test(value) || (colorProperty.test(prop) && hasColor(value))) {
        report(file, declaration.source.start.line, prop + ": " + value);
      }
    });
    css.walkAtRules("apply", (rule) => {
      if (hasPaletteUtility(rule.params)) report(file, rule.source.start.line, rule.params);
    });
    continue;
  }

  const syntax = ts.createSourceFile(file, source, ts.ScriptTarget.Latest, true);
  function visit(node) {
    if (ts.isStringLiteralLike(node) || ts.isTemplateLiteralToken(node)) {
      const value = node.text;
      const attribute = ts.findAncestor(node, ts.isJsxAttribute);
      const name = attribute?.name.getText(syntax);
      const literalStyle = name && /^(style|color|fill|stroke|stopColor)$/.test(name) && (hasColor(value) || tailwindPaletteRef.test(value));
      if (hasPaletteUtility(value) || literalStyle || (file !== showcaseFile && paletteRef.test(value))) {
        report(file, syntax.getLineAndCharacterOfPosition(node.getStart(syntax)).line + 1, value);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(syntax);
}

if (violations) process.exitCode = 1;

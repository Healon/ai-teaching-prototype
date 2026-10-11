// 原型自訂 ESLint 規則（工作計畫 §4.3）。允許的模組由 eslint.config.mjs 以 files／ignores 決定，
// 規則本身不看路徑；規則單元測試在 eslint-rules/__tests__/（RuleTester）。
//
// 已知限制（靜態分析無法全攔）：動態組字串（w["Da" + "te"]）、Reflect.get(window, k)、
// 經函式參數傳入的 window／storage 物件、eval／Function。以 code review 補足（README、docs/pm0-notes.md）。

/** 取得 MemberExpression 的屬性名（含 computed 字串常值與無插值模板字串）。 */
function propName(node) {
  if (!node || node.type !== "MemberExpression") return null;
  const p = node.property;
  if (!node.computed && p.type === "Identifier") return p.name;
  if (node.computed && p.type === "Literal" && typeof p.value === "string") return p.value;
  if (node.computed && p.type === "TemplateLiteral" && p.expressions.length === 0) return p.quasis[0]?.value.cooked ?? null;
  return null;
}

/** 解構取出的屬性名：const { localStorage } = window／const { Date: D } = globalThis */
function patternKeyName(prop) {
  if (prop.type !== "Property") return null;
  if (!prop.computed && prop.key.type === "Identifier") return prop.key.name;
  if (prop.key.type === "Literal" && typeof prop.key.value === "string") return prop.key.value;
  return null;
}

/**
 * 對指定名稱的全域參照呼叫 cb：包含未宣告的（scope.through）與設定為內建／環境全域的變數
 * （例：ES 內建 Date、瀏覽器 localStorage；這些會解析到 global scope 的隱含變數，不在 through 內）。
 */
function forEachGlobalReference(context, node, names, cb) {
  const scope = context.sourceCode.getScope(node);
  const isValue = (ref) => ref.isValueReference !== false; // TypeScript 型別參照（x: Date）不是執行期存取
  for (const ref of scope.through) {
    if (names.has(ref.identifier.name) && isValue(ref)) cb(ref.identifier);
  }
  for (const name of names) {
    const variable = scope.set.get(name);
    if (!variable || variable.defs.length > 0) continue; // 檔內自行宣告的同名變數不算
    for (const ref of variable.references) if (isValue(ref)) cb(ref.identifier);
  }
}

const TIME_GLOBALS = new Set(["Date", "Temporal"]);
const TIME_MEMBERS = new Set(["Date", "Temporal", "DateTimeFormat"]);
const LOCALE_METHODS = new Set(["toLocaleString", "toLocaleDateString", "toLocaleTimeString"]);

const noDirectTime = {
  meta: {
    type: "problem",
    docs: { description: "時間只來自 ctx.now：禁止直接使用 Date、Intl.DateTimeFormat、無參數 toLocale*String()" },
    schema: [],
    messages: {
      global: "禁止直接使用 {{name}}：時間只能來自 ctx.now（lib/clock.ts、lib/format/** 例外）。",
      member: "禁止經屬性存取 {{name}}（例：window.Date、w.Date、Intl.DateTimeFormat）：時間只能來自 ctx.now。",
      destructure: "禁止以解構取出 {{name}}：時間只能來自 ctx.now。",
      locale: "禁止無參數呼叫 {{name}}()：會依執行環境的時區與語系輸出現在時間格式；請用 lib/format。",
    },
  },
  create(context) {
    return {
      "Program:exit"(program) {
        // Intl.DateTimeFormat 由 MemberExpression 處理；這裡只報 Date／Temporal 本身
        forEachGlobalReference(context, program, TIME_GLOBALS, (id) => {
          context.report({ node: id, messageId: "global", data: { name: id.name } });
        });
      },
      MemberExpression(node) {
        const name = propName(node);
        if (name && TIME_MEMBERS.has(name)) {
          context.report({ node, messageId: "member", data: { name } });
        }
      },
      ObjectPattern(node) {
        for (const prop of node.properties) {
          const name = patternKeyName(prop);
          if (name && TIME_MEMBERS.has(name)) context.report({ node: prop, messageId: "destructure", data: { name } });
        }
      },
      CallExpression(node) {
        const name = propName(node.callee);
        if (name && LOCALE_METHODS.has(name) && node.arguments.length === 0) {
          context.report({ node, messageId: "locale", data: { name } });
        }
      },
    };
  },
};

const STORAGE = new Set(["localStorage", "sessionStorage"]);

const noDirectStorage = {
  meta: {
    type: "problem",
    docs: { description: "localStorage／sessionStorage 只經 lib/client-store" },
    schema: [],
    messages: {
      direct: "禁止直接使用 {{name}}：請經 lib/client-store（草稿清除與身分分鍵集中處理）。",
    },
  },
  create(context) {
    return {
      "Program:exit"(program) {
        forEachGlobalReference(context, program, STORAGE, (id) => {
          context.report({ node: id, messageId: "direct", data: { name: id.name } });
        });
      },
      MemberExpression(node) {
        const name = propName(node);
        if (name && STORAGE.has(name)) context.report({ node, messageId: "direct", data: { name } });
      },
      ObjectPattern(node) {
        for (const prop of node.properties) {
          const name = patternKeyName(prop);
          if (name && STORAGE.has(name)) context.report({ node: prop, messageId: "direct", data: { name } });
        }
      },
    };
  },
};

/** 走訪節點內所有字串（字串常值、模板字串片段、JSX 文字屬性）。 */
function stringVisitors(check) {
  return {
    Literal(node) {
      if (typeof node.value === "string") check(node, node.value);
    },
    TemplateElement(node) {
      check(node, node.value.cooked ?? node.value.raw);
    },
  };
}

const MIN_PX = 15;
const SMALL_TEXT_RE = /(?:^|[\s"'`:!])(?:[\w-]+:)*!?text-\[(?:length:)?(\d*\.?\d+)(px|rem|em)\]/g;

const noSmallText = {
  meta: {
    type: "problem",
    docs: { description: "禁止小於 15px 的字級（text-xs 已重新定義為 15px，允許）" },
    schema: [],
    messages: {
      small: "字級 {{value}} 小於 15px（設計計畫 §8.5 最小字級 15px）；請用 text-xs（15px）以上。",
    },
  },
  create(context) {
    const toPx = (n, unit) => (unit === "px" ? n : n * 16);
    return {
      ...stringVisitors((node, text) => {
        for (const m of text.matchAll(SMALL_TEXT_RE)) {
          const px = toPx(Number(m[1]), m[2]);
          if (px < MIN_PX) context.report({ node, messageId: "small", data: { value: `${m[1]}${m[2]}` } });
        }
      }),
      // style={{ fontSize: 12 }}／fontSize: "0.75rem"
      Property(node) {
        const key = node.key.type === "Identifier" ? node.key.name : node.key.type === "Literal" ? node.key.value : null;
        if (key !== "fontSize" && key !== "font-size") return;
        const v = node.value;
        if (v.type === "Literal" && typeof v.value === "number" && v.value < MIN_PX) {
          context.report({ node: v, messageId: "small", data: { value: `${v.value}px` } });
        }
        if (v.type === "Literal" && typeof v.value === "string") {
          const m = v.value.trim().match(/^(\d*\.?\d+)(px|rem|em)$/);
          if (m && toPx(Number(m[1]), m[2]) < MIN_PX) context.report({ node: v, messageId: "small", data: { value: v.value } });
        }
      },
    };
  },
};

const FOCUS_BAD_RE = /(?:^|[\s"'`])(?:[\w-]+:)*!?(outline-offset-0|outline-offset-\[0(?:px|rem)?\]|-outline-offset-\S+|ring-inset)(?=$|[\s"'`])/g;

const noFocusOffsetZero = {
  meta: {
    type: "problem",
    docs: { description: "禁止焦點環 offset 0 或 inset（淺色主題藍環緊貼 CTA 只有 1.35:1）" },
    schema: [],
    messages: {
      bad: "禁止 {{cls}}：焦點環一律保留 2px offset（設計計畫 §8.3）。",
    },
  },
  create(context) {
    return {
      ...stringVisitors((node, text) => {
        for (const m of text.matchAll(FOCUS_BAD_RE)) context.report({ node, messageId: "bad", data: { cls: m[1] } });
      }),
      Property(node) {
        const key = node.key.type === "Identifier" ? node.key.name : null;
        if (key !== "outlineOffset") return;
        const v = node.value;
        if (v.type === "Literal" && (v.value === 0 || (typeof v.value === "string" && /^-|^0(px|rem|em)?$/.test(v.value.trim())))) {
          context.report({ node: v, messageId: "bad", data: { cls: `outlineOffset: ${JSON.stringify(v.value)}` } });
        }
      },
    };
  },
};

function firstArgUrl(arg) {
  if (!arg) return null;
  if (arg.type === "Literal" && typeof arg.value === "string") return arg.value;
  if (arg.type === "TemplateLiteral") return arg.quasis[0]?.value.cooked ?? null;
  return null;
}

const noExternalFetch = {
  meta: {
    type: "problem",
    docs: { description: "禁止 fetch 對外網址（G-05）" },
    schema: [],
    messages: {
      external: "禁止 fetch 對外網址（{{url}}）：原型不連任何外部服務（G-05）。",
    },
  },
  create(context) {
    const isFetch = (callee) =>
      (callee.type === "Identifier" && callee.name === "fetch") || propName(callee) === "fetch";
    return {
      CallExpression(node) {
        if (!isFetch(node.callee)) return;
        const url = firstArgUrl(node.arguments[0]);
        if (url && /^(https?:)?\/\//i.test(url.trim())) {
          context.report({ node, messageId: "external", data: { url: url.slice(0, 60) } });
        }
      },
    };
  },
};

const plugin = {
  meta: { name: "eslint-plugin-proto", version: "0.0.0" },
  rules: {
    "no-direct-time": noDirectTime,
    "no-direct-storage": noDirectStorage,
    "no-small-text": noSmallText,
    "no-focus-offset-zero": noFocusOffsetZero,
    "no-external-fetch": noExternalFetch,
  },
};

export default plugin;

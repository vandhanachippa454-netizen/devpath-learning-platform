/**
 * codeParser.js — multi-language static analyzer
 * Returns an ordered array of ExecutionStep objects for RuntimeVisualizer.
 *
 * Each step: { type, lineNum, rawLine, varName, values, expression, explain, meta }
 */

/* ─── step types ─────────────────────────────────────────────────── */
export const T = {
  VAR:        "var_declare",
  ARRAY:      "array_create",
  OBJECT:     "object_create",
  LOOP:       "loop_start",
  CONDITION:  "condition",
  MATH:       "math_op",
  ASSIGN:     "assignment",
  OBJ_SET:    "object_set",
  ARR_OP:     "array_op",
  RETURN:     "return_stmt",
  FN_DEF:     "fn_define",
  FN_CALL:    "fn_call",
  PRINT:      "print_stmt",
  IMPORT:     "import_stmt",
  CLASS:      "class_def",
  SQL_SELECT: "sql_select",
  SQL_JOIN:   "sql_join",
  SQL_WHERE:  "sql_where",
};

/* ─── helpers ────────────────────────────────────────────────────── */
function isBlank(l)   { return !l.trim(); }
function isComment(l, lang) {
  const t = l.trim();
  if (["javascript","typescript","java","kotlin","c","cpp","go","rust","swift"]
        .includes(lang)) return t.startsWith("//") || t.startsWith("*") || t.startsWith("/*");
  if (["python","ruby","bash"].includes(lang)) return t.startsWith("#");
  if (lang === "sql") return t.startsWith("--") || t.startsWith("/*");
  return false;
}
function stripSemi(s) { return (s || "").trim().replace(/;$/, "").trim(); }
function extractVar(line) {
  /* handles: const x=, let x=, var x=, int x=, String x=, x= (python) */
  const m = line.match(
    /(?:(?:const|let|var|final|int|long|double|float|String|bool|boolean|char|auto|val|var)\s+)?(\w+)\s*=/
  );
  return m ? m[1] : null;
}
function extractRHS(line) {
  const eq = line.indexOf("=");
  if (eq === -1) return line.trim();
  return stripSemi(line.slice(eq + 1));
}
function parseListLiteral(line) {
  /* grabs content from [...] or {...} (not new ...) */
  const m = line.match(/[\[{]([^\]{}]+)[\]}]/);
  if (!m) return null;
  const items = m[1].split(",").map(s => s.trim()).filter(Boolean);
  return items.length >= 2 ? items : null;
}
function extractFnName(line) {
  const m = line.match(
    /(?:function|def|func|fn|void|int|String|bool|boolean|public|private|protected|static|async)\s+(\w+)\s*\(/
  );
  return m ? m[1] : null;
}

/* ─── language-specific keyword tables ──────────────────────────── */
const PRINT_FNS = /System\.out\.print|console\.log|print\s*\(|printf|println|fmt\.Print|puts\b|echo\b|log\(/;
const LOOP_KW   = /^\s*(for|while|forEach|do\s*\{)/;
const COND_KW   = /^\s*(if|else if|elif|switch|match|case)\s*[\s(]/;
const RETURN_KW = /^\s*return\b/;
const FN_DEF_KW = /(?:function |def |func |fn |public |private |static |async function |\bvoid\b|\bint\b.*\()/;
const IMPORT_KW = /^\s*(import |from |#include|using |require\s*\()/;
const CLASS_KW  = /^\s*(class |struct |interface |enum )\s*\w/;

/* ─── main export ────────────────────────────────────────────────── */
export function parseCodeToSteps(code = "", language = "javascript") {
  if (!code.trim()) return [];
  const lang  = language.toLowerCase().replace(/script$/, "script");
  const lines = code.split("\n");
  const steps = [];

  lines.forEach((rawLine, idx) => {
    if (isBlank(rawLine) || isComment(rawLine, lang)) return;
    const line    = rawLine.trim();
    const lineNum = idx + 1;

    /* SQL special path */
    if (lang === "sql") {
      const step = parseSQLLine(line, lineNum, rawLine);
      if (step) steps.push(step);
      return;
    }

    const step = parseGenericLine(line, lineNum, rawLine, lang, steps);
    if (step) steps.push(step);
  });

  return steps;
}

/* ─── generic line parser ────────────────────────────────────────── */
function parseGenericLine(line, lineNum, rawLine, lang, prevSteps) {
  const base = { lineNum, rawLine };

  /* 1. IMPORT */
  if (IMPORT_KW.test(line)) {
    const mod = line.replace(/import\s+|from\s+|require\s*\(|\)|\"|\'|;/g, "").trim();
    return { ...base, type: T.IMPORT, explain: `Importing module: ${mod}`, meta: { mod } };
  }

  /* 2. CLASS */
  if (CLASS_KW.test(line)) {
    const m = line.match(/(?:class|struct|interface|enum)\s+(\w+)/);
    return { ...base, type: T.CLASS, varName: m?.[1] || "Class",
      explain: `${/interface|enum/.test(line) ? "Interface/Enum" : "Class"} '${m?.[1]}' defined.`, meta: {} };
  }

  /* 3. PRINT */
  if (PRINT_FNS.test(line)) {
    const arg = line.match(/\(([^)]*)\)/)?.[1] || "";
    return { ...base, type: T.PRINT, expression: arg,
      explain: `Printing to console: ${arg}`, meta: { arg } };
  }

  /* 4. RETURN */
  if (RETURN_KW.test(line)) {
    const val = stripSemi(line.replace(/^return\s*/, ""));
    return { ...base, type: T.RETURN, expression: val,
      explain: `Returning value: ${val}`, meta: { val } };
  }

  /* 5. FUNCTION DEFINITION */
  if (FN_DEF_KW.test(line) && line.includes("(") && !line.startsWith("if") && !line.startsWith("for")) {
    const name = extractFnName(line);
    if (name) {
      const params = line.match(/\(([^)]*)\)/)?.[1] || "";
      return { ...base, type: T.FN_DEF, varName: name,
        explain: `Function '${name}' defined${params ? ` with params: ${params}` : ""}.`,
        meta: { params } };
    }
  }

  /* 6. LOOP */
  if (LOOP_KW.test(line)) {
    const cond = line.replace(/^(for|while|forEach)\s*/, "").trim();
    let explain = "";
    if (/for\s*\(/.test(line)) {
      const m = line.match(/i\s*[<>=]+\s*(\w+(?:\.length|\.size\(\))?|\d+)/);
      explain = `Loop starts. Iterator begins at 0${m ? `, runs while ${m[0]}` : ""}.`;
    } else if (/for.+in\s+/i.test(line) || /for.+of\s+/i.test(line)) {
      explain = "Iterating over each element of the collection.";
    } else {
      explain = `Loop begins — condition: ${stripSemi(cond).slice(0, 60)}`;
    }
    return { ...base, type: T.LOOP, expression: cond, explain, meta: { cond } };
  }

  /* 7. CONDITION */
  if (COND_KW.test(line)) {
    const cond = (line.match(/(?:if|else if|elif|switch)\s*\(([^)]+)\)/)?.[1] ||
                  line.match(/(?:if|elif)\s+(.+?):/)?.[1] || "condition").trim();
    return { ...base, type: T.CONDITION, expression: cond,
      explain: `Checking condition: "${cond.slice(0, 70)}"`, meta: { cond } };
  }

  /* 8. ARRAY / LIST creation */
  if (line.includes("=") && !line.includes("==")) {
    /* Java: int[] x = {1,2,3} or new int[]{1,2,3} */
    /* JS/Python: x = [1,2,3] */
    const items = parseListLiteral(line);
    const isArr  = /\[|\{/.test(extractRHS(line)) && items && items.length >= 2;
    const hasNew = /new\s+(int|String|ArrayList|List|Array|int\[\])/.test(line);
    if (isArr || hasNew) {
      const varName = extractVar(line) || "arr";
      const values  = items || [];
      return { ...base, type: T.ARRAY, varName, values,
        explain: `Array/List '${varName}' created with ${values.length > 0 ? values.length + " elements: [" + values.slice(0,6).join(", ") + (values.length>6?"…":"")+"]" : "dynamic storage"}.`,
        meta: {} };
    }
  }

  /* 9. OBJECT / MAP creation */
  const rhs = extractRHS(line);
  if (line.includes("=") && !line.includes("==") &&
      (/new\s+HashMap|new\s+Map|new\s+Dict|new\s+Object|new\s+TreeMap|new\s+HashSet|new\s+Set/.test(line) ||
       /=\s*\{\}\s*;?\s*$/.test(line) || /=\s*\{\s*\}\s*;?\s*$/.test(line) ||
       /=\s*dict\(\)/.test(line) || /=\s*\[\]\s*;?\s*$/.test(line) && /set|map|list|dict/i.test(line))) {
    const varName = extractVar(line) || "map";
    const kind    = /[Ss]et/.test(line) ? "HashSet" : /[Mm]ap|[Dd]ict/.test(line) ? "HashMap" : /[Ll]ist/.test(line) ? "List" : "Object";
    return { ...base, type: T.OBJECT, varName, expression: kind,
      explain: `Empty ${kind} '${varName}' created — supports O(1) lookup.`, meta: { kind } };
  }

  /* 10. OBJECT/MAP SET: map[k]=v  or  map.put(k,v) or set.add(v) */
  if (/\w+\[.+\]\s*=\s*/.test(line) && !line.trim().startsWith("if") && !line.trim().startsWith("for")) {
    const kM = line.match(/\[([^\]]+)\]/);
    const vM = line.match(/\]\s*=\s*(.+)/);
    const key = kM?.[1]?.trim() || "key";
    const val = stripSemi(vM?.[1] || "val");
    return { ...base, type: T.OBJ_SET, varName: line.split("[")[0].trim(),
      expression: `${key} → ${val}`,
      explain: `Inserting into HashMap/Object: key "${key}" → value ${val}`, meta: { key, val } };
  }
  if (/\.put\s*\(/.test(line)) {
    const m = line.match(/\.put\s*\(([^,]+),\s*([^)]+)\)/);
    const key = m?.[1]?.trim() || "key", val = m?.[2]?.trim() || "val";
    return { ...base, type: T.OBJ_SET, varName: line.split(".")[0].trim(),
      expression: `${key} → ${val}`,
      explain: `HashMap.put(): inserting key=${key}, value=${val}`, meta: { key, val } };
  }
  if (/\.add\s*\(/.test(line)) {
    const m = line.match(/\.add\s*\(([^)]+)\)/);
    const val = m?.[1]?.trim() || "val";
    return { ...base, type: T.ARR_OP, expression: `add(${val})`,
      explain: `Adding element '${val}' to collection.`, meta: { val } };
  }

  /* 11. MATH operation (assignment with binary op) */
  if (line.includes("=") && !line.includes("==") &&
      /[\+\-\*\/\%]/.test(rhs) && !/^\s*(if|for|while|return)/.test(line)) {
    const varName = extractVar(line) || "result";
    return { ...base, type: T.MATH, varName, expression: rhs,
      explain: `Computing: ${rhs.slice(0,60)} → result stored in '${varName}'.`,
      meta: { expr: rhs } };
  }

  /* 12. FUNCTION CALL (standalone) */
  if (/\w+\s*\(/.test(line) && !line.includes("function") && !line.includes("def ") &&
      !line.includes("class ") && !FN_DEF_KW.test(line)) {
    const m = line.match(/(\w+)\s*\(/);
    const fn = m?.[1] || "fn";
    if (!["if","for","while","switch","catch"].includes(fn)) {
      const args = line.match(/\(([^)]*)\)/)?.[1] || "";
      return { ...base, type: T.FN_CALL, varName: fn, expression: args,
        explain: `Calling function '${fn}'${args ? ` with: ${args.slice(0,50)}` : ""}.`,
        meta: { fn, args } };
    }
  }

  /* 13. GENERIC ASSIGNMENT */
  if (line.includes("=") && !line.includes("==") && extractVar(line)) {
    const varName = extractVar(line);
    const val     = stripSemi(rhs);
    return { ...base, type: T.VAR, varName, expression: val,
      explain: `Variable '${varName}' ${/const|final/.test(line) ? "declared" : "assigned"}: ${val.slice(0,60)}`,
      meta: { val } };
  }

  return null;
}

/* ─── SQL parser ─────────────────────────────────────────────────── */
function parseSQLLine(line, lineNum, rawLine) {
  const up = line.toUpperCase().trim();
  const base = { lineNum, rawLine };
  if (up.startsWith("SELECT")) return { ...base, type: T.SQL_SELECT, expression: line, explain: `SELECT: fetching columns — ${line.slice(0,60)}` };
  if (up.startsWith("FROM"))   return { ...base, type: T.SQL_SELECT, expression: line, explain: `FROM: reading table — ${line.slice(0,50)}` };
  if (up.startsWith("JOIN"))   return { ...base, type: T.SQL_JOIN,   expression: line, explain: `JOIN: merging tables — ${line.slice(0,60)}` };
  if (up.startsWith("WHERE"))  return { ...base, type: T.SQL_WHERE,  expression: line, explain: `WHERE: filtering rows — ${line.slice(0,60)}` };
  if (up.startsWith("ORDER"))  return { ...base, type: T.SQL_SELECT, expression: line, explain: `ORDER BY: sorting result set` };
  return null;
}

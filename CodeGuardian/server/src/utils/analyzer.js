import { ESLint } from "eslint";

const analyzer = new ESLint({
  overrideConfigFile: true,
  overrideConfig: [{
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly", process: "readonly", setTimeout: "readonly",
        setInterval: "readonly", fetch: "readonly", window: "readonly",
        document: "readonly", alert: "readonly"
      }
    },
    rules: {
      "no-undef": "error",
      "no-unused-vars": ["warn", { "argsIgnorePattern": "^_", "varsIgnorePattern": "^_" }],
      "no-var": "error",
      "prefer-const": "warn",
      "eqeqeq": ["error", "always"],
      "no-eval": "error",
      "no-debugger": "error",
      "no-unreachable": "error",
      "no-constant-condition": "warn"
    }
  }]
});

function addIssue(issues, ruleId, message, severity, line, column, suggestion) {
  issues.push({ ruleId, message, severity, line, column, suggestion });
}

export async function analyzeCode(code) {
  if (typeof code !== "string" || !code.trim()) {
    const error = new Error("Please provide JavaScript code to analyze.");
    error.status = 400;
    throw error;
  }
  if (code.length > 50000) {
    const error = new Error("Code is too large. Maximum allowed size is 50,000 characters.");
    error.status = 413;
    throw error;
  }

  const results = await analyzer.lintText(code, { filePath: "submitted-code.js" });
  const lint = results[0];
  const issues = lint.messages.map((item) => ({
    ruleId: item.ruleId || "parser-error",
    message: item.message,
    severity: item.severity === 2 ? "error" : "warning",
    line: item.line || 1,
    column: item.column || 1,
    suggestion: item.ruleId === "no-unused-vars"
      ? "Remove the unused variable or use it in your code."
      : item.ruleId === "eqeqeq"
        ? "Use strict equality (=== or !==) to avoid type coercion."
        : item.ruleId === "no-undef"
          ? "Declare the variable or check its spelling and scope."
          : "Review this line and follow the rule recommendation."
  }));

  const patterns = [
    { regex: /\beval\s*\(/g, rule: "security/no-eval", message: "Avoid eval(); it can execute dynamically constructed code.", suggestion: "Replace eval with explicit parsing or safer functions." },
    { regex: /\.innerHTML\s*=/g, rule: "security/inner-html", message: "Direct innerHTML assignment can introduce cross-site scripting risks.", suggestion: "Prefer textContent or sanitize untrusted HTML with a trusted sanitizer." },
    { regex: /(api[_-]?key|secret|password)\s*[:=]\s*["'][^"']{8,}["']/gi, rule: "security/hardcoded-secret", message: "Possible hard-coded secret detected.", suggestion: "Move secrets to environment variables and rotate exposed credentials." },
    { regex: /console\.log\s*\(/g, rule: "quality/console-log", message: "Debug logging found in submitted code.", suggestion: "Remove temporary logs or use a controlled logger." }
  ];

  for (const pattern of patterns) {
    let match;
    while ((match = pattern.regex.exec(code)) !== null) {
      const before = code.slice(0, match.index);
      const line = before.split("\n").length;
      const column = match.index - before.lastIndexOf("\n");
      addIssue(issues, pattern.rule, pattern.message,
        pattern.rule.startsWith("security/") ? "error" : "info",
        line, column, pattern.suggestion);
    }
  }

  const lines = code.split(/\r?\n/);
  const normalized = lines.map((line) => line.trim()).filter(Boolean);
  const frequencies = new Map();
  for (const line of normalized) frequencies.set(line, (frequencies.get(line) || 0) + 1);
  const duplicateLines = [...frequencies.values()].reduce((sum, count) => sum + Math.max(0, count - 1), 0);
  const metrics = {
    lines: lines.length,
    characters: code.length,
    functions: (code.match(/\bfunction\b|=>/g) || []).length,
    duplicateLines
  };

  const summary = {
    errors: issues.filter((item) => item.severity === "error").length,
    warnings: issues.filter((item) => item.severity === "warning").length,
    info: issues.filter((item) => item.severity === "info").length
  };
  const deductions = summary.errors * 12 + summary.warnings * 5 + summary.info * 2 + duplicateLines * 2;
  const score = Math.max(0, Math.min(100, 100 - deductions));

  return { issues: issues.sort((a, b) => a.line - b.line || a.column - b.column), metrics, summary, score };
}


const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhazUxODhAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNjM2MSwiaWF0IjoxNzc3NzA1NDYxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTYyNjNlYzMtNDcyOS00ZGU1LWIxMDEtNjhmMjc3NDI5M2JjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW1hbiBrdW1hciIsInN1YiI6ImMzNWFiMTMzLTY5YzMtNDI5ZS04ODJmLWNjNDk0ODExNDc4MSJ9LCJlbWFpbCI6ImFrNTE4OEBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImFtYW4ga3VtYXIiLCJyb2xsTm8iOiJyYTIzMTEwNDIwMTAwMjUiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJjMzVhYjEzMy02OWMzLTQyOWUtODgyZi1jYzQ5NDgxMTQ3ODEiLCJjbGllbnRTZWNyZXQiOiJlSnJCUHR2ZHhxUGZCcmVGIn0.d5h4Hl28GIROBa4W65a0lI3ya_SbbpNkx9ChnbLNs58";
const LOG_API_URL = "http://20.207.122.201/evaluation-service/logs";

// Valid values (must be lowercase)
const VALID_STACKS = ["backend", "frontend"];
const VALID_LEVELS = ["debug", "info", "warn", "error", "fatal"];
const VALID_PACKAGES_BACKEND = [
  "cache", "controller", "cron_job", "db", "domain",
  "handler", "repository", "route", "service",
];
const VALID_PACKAGES_FRONTEND = [
  "api", "component", "hook", "page", "state", "style",
];
const VALID_PACKAGES_COMMON = ["auth", "config", "middleware", "utils"];

/**
 * Log - sends a log entry to the evaluation server
 * @param {string} stack   - "backend" | "frontend"
 * @param {string} level   - "debug" | "info" | "warn" | "error" | "fatal"
 * @param {string} pkg     - package name (see valid values above)
 * @param {string} message - descriptive log message
 */
async function Log(stack, level, pkg, message) {

  if (!VALID_STACKS.includes(stack))
    return console.error(`[Logger] Invalid stack: ${stack}`);
  if (!VALID_LEVELS.includes(level))
    return console.error(`[Logger] Invalid level: ${level}`);

  const allValid = [
    ...VALID_PACKAGES_COMMON,
    ...(stack === "backend" ? VALID_PACKAGES_BACKEND : VALID_PACKAGES_FRONTEND),
  ];
  if (!allValid.includes(pkg))
    return console.error(`[Logger] Invalid package "${pkg}" for stack "${stack}"`);

  try {
    const res = await fetch(LOG_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${ACCESS_TOKEN}`,
      },
      body: JSON.stringify({ stack, level, package: pkg, message }),
    });

    const data = await res.json();
    console.log(`[Logger] ✅ ${level.toUpperCase()} | ${pkg} | ${message}`);
    return data;
  } catch (err) {
    console.error(`[Logger] ❌ Failed to send log: ${err.message}`);
  }
}

module.exports = { Log };

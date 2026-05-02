
const YOUR_EMAIL = "ak5188@srmist.edu.in";
const YOUR_NAME = "Aman Kumar";
const YOUR_MOBILE = "7488585028";
const YOUR_GITHUB_USERNAME = "Antroooo";
const YOUR_ROLL_NO = "RA2311042010025";
const ACCESS_CODE = "QkbpxH";
const CLIENT_ID = "c35ab133-69c3-429e-882f-cc4948114781";
const CLIENT_SECRET = "eJrBPtvdxqPfBreF";
const BASE = "http://20.207.122.201/evaluation-service";
async function register() {
  console.log("\n Step 1: Registering...\n");
  const res = await fetch(`${BASE}/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: YOUR_EMAIL,
      name: YOUR_NAME,
      mobileNo: YOUR_MOBILE,
      githubUsername: YOUR_GITHUB_USERNAME,
      rollNo: YOUR_ROLL_NO,
      accessCode: ACCESS_CODE,
    }),
  });

  const data = await res.json();
  console.log(" Registration Response:\n", JSON.stringify(data, null, 2));
  console.log("\n SAVE your clientID and clientSecret NOW!");
  console.log("    Then paste them into auth.js and run: node auth.js gettoken\n");
}
async function getToken() {
  console.log("\n Step 2: Getting auth token...\n");

  const res = await fetch(`${BASE}/auth`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: YOUR_EMAIL,
      name: YOUR_NAME,
      rollNo: YOUR_ROLL_NO,
      accessCode: ACCESS_CODE,
      clientID: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
    }),
  });

  const data = await res.json();
  console.log("Auth Response:\n", JSON.stringify(data, null, 2));
  console.log("\nCOPY the access_token and paste it into:");
  console.log("    → notification_app_be/priority_inbox.js (ACCESS_TOKEN)");
  console.log("    → logging_middleware/logger.js (ACCESS_TOKEN)\n");
}

// ─── Run based on argument ────────────────────────────────────────────────────
const arg = process.argv[2];
if (arg === "gettoken") {
  getToken().catch(console.error);
} else {
  register().catch(console.error);
}

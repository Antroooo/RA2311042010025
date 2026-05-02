
const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhazUxODhAc3JtaXN0LmVkdS5pbiIsImV4cCI6MTc3NzcwNjM2MSwiaWF0IjoxNzc3NzA1NDYxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiMTYyNjNlYzMtNDcyOS00ZGU1LWIxMDEtNjhmMjc3NDI5M2JjIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoiYW1hbiBrdW1hciIsInN1YiI6ImMzNWFiMTMzLTY5YzMtNDI5ZS04ODJmLWNjNDk0ODExNDc4MSJ9LCJlbWFpbCI6ImFrNTE4OEBzcm1pc3QuZWR1LmluIiwibmFtZSI6ImFtYW4ga3VtYXIiLCJyb2xsTm8iOiJyYTIzMTEwNDIwMTAwMjUiLCJhY2Nlc3NDb2RlIjoiUWticHhIIiwiY2xpZW50SUQiOiJjMzVhYjEzMy02OWMzLTQyOWUtODgyZi1jYzQ5NDgxMTQ3ODEiLCJjbGllbnRTZWNyZXQiOiJlSnJCUHR2ZHhxUGZCcmVGIn0.d5h4Hl28GIROBa4W65a0lI3ya_SbbpNkx9ChnbLNs58";
const API_URL = "http://20.207.122.201/evaluation-service/notifications";

const TYPE_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

class MinHeap {
  constructor() {
    this.heap = [];
  }

  size() {
    return this.heap.length;
  }

  peek() {
    return this.heap[0];
  }

  push(item) {
    this.heap.push(item);
    this._bubbleUp(this.heap.length - 1);
  }

  pop() {
    const top = this.heap[0];
    const last = this.heap.pop();
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this._sinkDown(0);
    }
    return top;
  }

  _bubbleUp(i) {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent].score <= this.heap[i].score) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  _sinkDown(i) {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.heap[left].score < this.heap[smallest].score)
        smallest = left;
      if (right < n && this.heap[right].score < this.heap[smallest].score)
        smallest = right;
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }
}
function computeScore(notification) {
  const typeWeight = TYPE_WEIGHT[notification.Type] || 0;
  const timestamp = new Date(notification.Timestamp).getTime(); // ms since epoch
  // typeWeight dominates; timestamp breaks ties within same type
  return typeWeight * 1e13 + timestamp;
}
async function fetchNotifications() {
  const res = await fetch(API_URL, {
    headers: {
      Authorization: `Bearer ${ACCESS_TOKEN}`,
    },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.notifications;
}
function getTopN(notifications, n = 10) {
  const heap = new MinHeap();

  for (const notification of notifications) {
    const scored = { ...notification, score: computeScore(notification) };

    if (heap.size() < n) {
      heap.push(scored);
    } else if (scored.score > heap.peek().score) {
      heap.pop();
      heap.push(scored);
    }
  }
  const result = [];
  while (heap.size() > 0) result.push(heap.pop());
  return result.sort((a, b) => b.score - a.score);
}
async function main() {
  const N = 10;

  console.log(`\n📬  Campus Notifications — Priority Inbox (Top ${N})\n`);
  console.log("Fetching notifications from server...\n");

  const notifications = await fetchNotifications();
  console.log(`Total notifications received: ${notifications.length}\n`);

  const topN = getTopN(notifications, N);

  console.log(`─── Top ${N} Priority Notifications ───────────────────────\n`);
  topN.forEach((n, i) => {
    const label =
      n.Type === "Placement" ? "" : n.Type === "Result" ? "" : "";
    console.log(
      `#${String(i + 1).padStart(2, "0")}  ${label} [${n.Type.padEnd(9)}]  ${n.Message.padEnd(30)}  🕐 ${n.Timestamp}`
    );
  });

  console.log("\n──────────────────────────────────────────────────────────\n");
}

main().catch((err) => {
  console.error("❌ Error:", err.message);
  process.exit(1);
});

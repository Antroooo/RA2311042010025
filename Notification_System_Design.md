# Stage 1

## Priority Inbox — System Design

---

### Problem Statement

Users lose track of important notifications due to high volume.
We need to always display the **top N most important unread notifications** first.

---

### Priority Formula

```
score = typeWeight × 10^13 + unixTimestampInMs
```

**Type Weights (higher = more important):**

| Type      | Weight |
|-----------|--------|
| Placement | 3      |
| Result    | 2      |
| Event     | 1      |

- `typeWeight` dominates ranking → all Placements always rank above all Results
- `unixTimestamp` breaks ties within the same type → more recent = higher rank

---

### How Top-N Is Maintained Efficiently

#### On Initial Load (Batch)
1. Fetch all notifications from the API
2. Run each through the score function
3. Use a **Min-Heap of size N** to find top N in **O(M log N)** time
   - M = total notifications, N = desired top count

#### On New Notification Arriving (Streaming / Real-time)
```
if heap.size < N:
    heap.push(newNotification)
else if newNotification.score > heap.peek().score:
    heap.pop()           ← removes the weakest of the top-N
    heap.push(newNotification)
```
- Each new notification: **O(log N)** — no full re-sort needed
- Heap always holds exactly the top N

---

### Why Min-Heap Over Sorting?

| Approach     | Initial Build | Insert New | Space |
|--------------|--------------|------------|-------|
| Sort array   | O(M log M)   | O(M log M) | O(M)  |
| Min-Heap     | O(M log N)   | O(log N)   | O(N)  |

Min-Heap is significantly faster when N << M and new notifications keep arriving.

---

### Data Flow

```
Notification API (GET)
        │
        ▼
  fetchNotifications()
        │
        ▼
  computeScore(notification)
  score = typeWeight × 10^13 + timestamp
        │
        ▼
  MinHeap.push/replace (size N)
        │
        ▼
  Top-N sorted descending
        │
        ▼
  Display to user
```

---

### Code Structure

```
notification_app_be/
└── priority_inbox.js    ← Min-Heap + scoring + API fetch

logging_middleware/
└── logger.js            ← Reusable Log(stack, level, pkg, message)

Notification_System_Design.md   ← This file
```

---

### Example Output

```
#01  🏢 [Placement]  CSX Corporation hiring          🕐 2026-04-22 17:51:18
#02  🏢 [Placement]  Advanced Micro Devices hiring    🕐 2026-04-22 17:49:42
#03  📊 [Result]     mid-sem                          🕐 2026-04-22 17:51:30
#04  📊 [Result]     project-review                   🕐 2026-04-22 17:50:42
#05  📅 [Event]      farewell                         🕐 2026-04-22 17:51:06
```

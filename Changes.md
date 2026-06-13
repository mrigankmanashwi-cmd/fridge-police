# FridgePolice - Implementation Notes

## What the app does
FridgePolice is a simple roommate food tracking system that manages shared fridge items, requests, approvals, consumption, and inventory corrections.

It ensures that shared food is not double-used and keeps inventory consistent with real-world usage.

---

## Scenario 1: Prevent double allocation
Handled by checking availableQuantity before approving a request.
If quantity is insufficient, request is rejected immediately.

This prevents two roommates from consuming the same last portion.

---

## Scenario 2: Expired approvals
Each approved request has an expiry timestamp.
A background interval checks and marks requests as "expired" after 60 seconds.

This ensures unused approvals do not remain active forever.

---

## Scenario 3: Duplicate items
Each food item uses a unique ID (crypto.randomUUID()).
This allows multiple items with the same name (e.g., ketchup bottles) to exist independently.

---

## Scenario 4: Inventory correction
A manual correction feature allows users to fix mismatch between app state and real fridge state.
This updates available quantity directly.

---

## Assumptions
- No database is used
- All state is stored in React memory
- No authentication is implemented
- Simplified UI is used for clarity
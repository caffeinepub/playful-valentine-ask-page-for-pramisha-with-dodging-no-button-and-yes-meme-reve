# Specification

## Summary
**Goal:** Make the “No” button reliably dodge on every user attempt (desktop + mobile) and show rotating confirmation-style English messages for each “No” attempt.

**Planned changes:**
- Fix “No” button event handling so hover (desktop) and touch/tap (mobile) consistently trigger a move to a new, visibly different on-screen position each time.
- Ensure the “Yes” button remains stationary and clickable during all “No” dodge interactions.
- Replace the current “No” attempt message behavior with a rotating set of English confirmation-style messages (e.g., “Are you sure?”), ensuring messages change on each attempt and removing/avoiding the “good choice” message for “No”.

**User-visible outcome:** On desktop or mobile, every attempt to interact with the “No” button makes it move away to a new position and displays a changing confirmation-style message above the buttons, while “Yes” stays clickable and unchanged.

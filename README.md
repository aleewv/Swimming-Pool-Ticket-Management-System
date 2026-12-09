# Swimming Pool Ticket Management System

Fundamentals of Programming Final Examination  
T1A — Group 01 | D3 Information Technology, Universitas Brawijaya

## Project Overview

Swimming Pool Ticket Management System is a TypeScript console application developed as a team project. Ticket officers can manage ticket records through full CRUD (Create, Read, Update, Delete) and Search features, as well as calculate visitor ticket payments with day pricing, visitor category adjustments, and member discounts.

## Problem Description

Manual swimming pool ticket sales can lead to mistakes in calculating prices and managing ticket records. This console application helps staff manage ticket types and prices consistently, search and filter saved records, and calculate visitor payments based on the selected day, visitor category, and membership status.

## System Users

- **Administrator:** Manages ticket records (create, view, update, delete, and search ticket data).
- **Ticket Officer:** Views available tickets and calculates visitor ticket prices with category adjustments and member discounts.

## Project Objectives

1. Simplify swimming pool ticket price calculations.
2. Calculate ticket prices based on the selected day and visitor category.
3. Apply member discounts consistently.
4. Implement full Create, Read, Update, Delete, and Search functionality for ticket records.
5. Build a modular console application in TypeScript using all programming concepts required for the final examination.

## System Features

| Feature | Behavior | Final Status |
| --- | --- | --- |
| Create | Add a new ticket with an auto-generated unique ID and input validation | **Implemented (Menu 1)** |
| Read (All & by ID) | Display all tickets with total count and average price, or view details by ID | **Implemented (Menu 2 & 3)** |
| Update | Edit ticket type, price, or status (`active`/`inactive`) with validation | **Implemented (Menu 4)** |
| Delete | Remove a ticket by ID after Y/N confirmation | **Implemented (Menu 5)** |
| Search | Search tickets by keyword (case-insensitive) with status and price range filters | **Implemented (Menu 6)** |
| Calculate Ticket Price | Calculate payment with day pricing, category deductions, and member discount | **Implemented (Menu 7)** |
| Exit | Stop the main menu loop and close the application | **Implemented (Menu 0)** |

## Data Entities

All three arrays start empty during a session. Ticket CRUD and Search operations operate on the `tickets` array in memory, while `customers` and `transactions` reflect the initial system design.

| Entity | Properties defined in code |
| --- | --- |
| `Ticket` | `ticketId`, `ticketType`, `price`, `isActive` |
| `Customer` | `customerId`, `customerName` |
| `Transaction` | `transactionId`, `ticketId`, `customerId`, `quantity`, `totalPrice` |

A separate `TicketCalculation` interface holds member status, day/category selections, price, discount, and total payment for one calculation session.

## Pricing Rules (Ticket Price Calculator)

| Selection | Price or Adjustment |
| --- | ---: |
| Weekday | Rp20,000 |
| Weekend | Rp30,000 |
| Holiday | Rp40,000 |
| Child | −Rp5,000 |
| Student | −Rp3,000 |
| Adult | No reduction |
| Member discount | 10% only if adjusted price is at least Rp30,000 |

Membership accepts `yes` or `no`. Day and category choices accept `1`, `2`, or `3`.

## Requirements Fulfillment Mapping

All UTS and new course material requirements are implemented in [`src/index.ts`](src/index.ts) with Indonesian explanatory comments:

- **Arithmetic operators (`+`, `-`, `*`, `/`, `%`):** `generateTicketId`, `calculateAveragePrice`, `calculateMemberDiscount`, `calculateTotalPayment`, `viewAllTickets`
- **Comparison operators:** `validateTicketPrice`, `calculateMemberDiscount`, `filterTickets`, `isValidChoice`
- **Logical operators (`&&`, `||`, `!`):** `startTicketOrder`, `filterTickets`, `isValidChoice`, `validateTicketPrice`
- **Compound assignment (`+=`, `-=`, `*=`, `/=`):** `generateTicketId` (`+=`), `applyCategoryAdjustment` (`-=`), `calculateMemberDiscount` (`*=`), `calculateAveragePrice` (`/=`)
- **Conditional statements (`if` / `else if` with compound conditions):** `validateTicketPrice`, `startTicketOrder`, `searchTicket`
- **`switch` (≥ 3 cases + `default`):** `getDayPrice`, `applyCategoryAdjustment`, `main`
- **3-level nested `if`:** `startTicketOrder`
- **Data types & variables:** `string`, `number`, `boolean`, `const`, `let`
- **Loops:** `for` (`calculateAveragePrice`), `while` (`main`, `askYesNoConfirmation`), `do...while` (`generateTicketId`), `for...of` (`viewAllTickets`, `searchTicket`), `forEach` (`createTicket`)
- **Array of objects operations:** `push` (`createTicket`), `find` (`findTicketById`), `findIndex` (`findTicketIndexById`), `filter` (`filterTickets`), `splice` (`deleteTicket`), `some` (`isTicketIdDuplicate`)

## How to Install and Run

Make sure Node.js and npm are installed, then run the following commands from the project root directory:

```bash
npm install
npx ts-node src/index.ts
```

The application displays the main menu:

```text
=== SWIMMING POOL TICKET MANAGEMENT ===
1. Create Ticket
2. View All Tickets
3. View Ticket by ID
4. Update Ticket
5. Delete Ticket
6. Search Ticket
7. Calculate Ticket Price
0. Exit
```

## Manual Testing

Enter each response separately at the corresponding terminal prompt.

| Test Case | Input Sequence | Expected Result |
| --- | --- | --- |
| Invalid menu input | `9` | Invalid menu message, then Enter prompt |
| Create (fresh session) | `1`, `Weekday`, `20000` | Active ticket `TKT-0001` is created |
| Create (negative price) | `1`, `Weekend`, `-1000` | Price validation error and Enter prompt |
| View All Tickets | `2` | Displays all saved tickets, total count, and average price |
| View Ticket by ID | `3`, `tkt-0001` | Displays `TKT-0001` details (case-insensitive) |
| Update Ticket | `4`, `TKT-0001`, `Weekday Promo`, `25000`, `inactive` | Updates ticket fields and displays updated data |
| Delete Ticket | `5`, `TKT-0001`, `y` | Deletes `TKT-0001` after confirmation and shows remaining count |
| Search Ticket | `6`, `week`, `active`, `15000`, `35000` | Displays matching active tickets within Rp15,000–Rp35,000 |
| Member calculator | `7`, `yes`, `3`, `3` | Price Rp40,000; discount Rp4,000; total Rp36,000 |
| Nonmember calculator | `7`, `no`, `1`, `1` | Price Rp15,000; discount Rp0; total Rp15,000 |
| Exit | `0` | Goodbye message and program ends |

The main menu returns after every action other than Exit.

## Team Members and Progress History

### Team Members & Progress 1 Contributions

| Name | Student ID (NIM) | GitHub | Verified Progress 1 Contribution |
| --- | --- | --- | --- |
| M. Ridho Alfaridzi Nasution (Team Leader) | 263140700111027 | [@dhoengineer](https://github.com/dhoengineer) | Project proposal and team responsibilities — [PR #4](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/4) |
| Ossamah Ale Ibaraja | 263140707111047 | [@aleewv](https://github.com/aleewv) | Repository & Setup: created initial entry point, configured TypeScript, and organized reports — [PR #1](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/1), [PR #2](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/2), [PR #6](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/6) |
| Melinda Sri Cahyani Situmorang | 263140700111004 | [@gargantua-rus](https://github.com/gargantua-rus) | Initial reports uploaded — [Project Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/ac4aabe), [Progress Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/6f18569) |

### Progress 2 — Main Menu and Ticket Calculator

**Deadline:** Friday, 27 November 2026, 23:59 WIB.

- Ossamah Ale Ibaraja implemented the repeating menu and ticket calculator in [PR #7](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7).
- Melinda Sri Cahyani Situmorang uploaded the [flowchart](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/cbfafce).
- M. Ridho Alfaridzi Nasution added [contributor comments](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/313bd2e).
- Additional integration PRs: [PR #8](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/8), [PR #9](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/9), [PR #10](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/10), [PR #11](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/11), and [PR #12](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/12).

### Progress 3 — Create Ticket

Menu 1 saves a ticket type and price in the `tickets` array with an auto-generated unique ID (`TKT-0001`, `TKT-0002`, etc.) and `Active` status.

- M. Ridho Alfaridzi Nasution implemented Create Ticket and ID generation in [PR #15](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/15).
- Melinda Sri Cahyani Situmorang submitted ticket validation in [PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16).
- Ossamah Ale Ibaraja integrated validation in `src/index.ts`, tested Menu 1, and [reviewed PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16#pullrequestreview-6111095270).

### Progress 4 — Read (View All & View by ID)

Menus 2 and 3 replace the earlier placeholders and display a friendly message when no tickets exist yet.

- **Menu 2 — View All Tickets (`viewAllTickets`):**
  - Iterates through `tickets` using `for...of` and prints each ticket's ID, type, price, and status (`Active` / `Inactive`).
  - Displays the total number of tickets.
  - Calculates the average ticket price using a `for` loop (`calculateAveragePrice`, contributed by Ossamah Ale Ibaraja), formatted as a whole number when exact or with 2 decimal places otherwise.
- **Menu 3 — View Ticket by ID (`viewTicketById`):**
  - Prompts for a ticket ID, trims whitespace, and matches case-insensitively using `Array.find()`.
  - Displays `Ticket ID not found.` when no match exists.

Example output of Menu 2 with two tickets:

```text
============================
Ticket ID   : TKT-0001
Ticket Type : Weekday
Price       : Rp20000
Status      : Active
============================
Ticket ID   : TKT-0002
Ticket Type : Weekend
Price       : Rp30000
Status      : Active
============================
Total tickets: 2
Average ticket price: Rp25000
```

### Progress 5 — Update and Delete

- **Menu 4 — Update Ticket (`updateTicket`):**
  - Finds the ticket by ID using `Array.find()` (case-insensitive) and displays its current data.
  - Prompts for a new ticket type, price, and status (`active` / `inactive`). Pressing Enter keeps the current value.
  - Validates each input using shared validation functions and stores updates in temporary variables first, ensuring invalid input cancels the entire update without modifying existing data.
  - Prints `No changes were made.` if all fields remain unchanged; otherwise saves and displays the updated ticket.
- **Menu 5 — Delete Ticket (`deleteTicket`):**
  - Locates the ticket index using `Array.findIndex()` (case-insensitive).
  - Displays the ticket details before deletion and prompts for `Y/N` confirmation in a loop until valid.
  - `N` cancels deletion; `Y` removes the ticket using `Array.splice()` and displays the remaining ticket count.

### Progress 6 — Search and Completion of Required Concepts

- **Menu 6 — Search Ticket (`searchTicket` & `filterTickets`):**
  - Filters tickets using `Array.filter()` based on a case-insensitive keyword matching either `ticketType` or `ticketId` (pressing Enter includes all keywords).
  - Supports additional filtering by ticket status (`all`, `active`, or `inactive`) and optional minimum/maximum price range with non-negative whole-number validation.
  - Validates that the minimum price does not exceed the maximum price and displays the matching records along with the total results count.
- Verified full coverage of all UTS and new programming requirements (operators, compound assignments, nested conditionals, `switch`, all required loop types, and array-of-objects methods) in `src/index.ts`.

### Progress 7 — Final Report, GitHub Evidence, and Code Freeze

- All CRUD, Search, and Ticket Price Calculator features are integrated, tested, and running without errors via `npm install` and `npx ts-node src/index.ts`.
- Documentation, flowchart (`swimming_pool_flowchart.png`), and reports in `docs/` are finalized for submission and demonstration.
- The `main` branch is finalized in **code freeze** status for final grading.
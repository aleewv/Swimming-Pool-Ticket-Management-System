# Swimming Pool Ticket Management System

Fundamentals of Programming Final Examination  
T1A — Group 01 | D3 Information Technology, Universitas Brawijaya

## Project Overview

Swimming Pool Ticket Management System is a TypeScript console application developed as a team project. Ticket officers can calculate visitor payments and create ticket types. Read, Update, Delete and Search are planned for later stages.

## Problem Description

Manual swimming pool ticket sales can lead to mistakes in calculating prices and recording transactions. The planned system helps staff select the day, visitor category, and membership status, then calculate the correct payment. Future progress stages will add transaction storage and management.

## System Users

- **Administrator:** Manages ticket records and monitors sales data (planned).
- **Ticket Officer:** Calculates ticket prices and records customer purchases (record management planned).

## Project Objectives

1. Simplify swimming pool ticket price calculations.
2. Calculate ticket prices based on the selected day and visitor category.
3. Apply member discounts consistently.
4. Develop Create, Read, Update, Delete and Search for ticket records.
5. Build a console application using the programming concepts required in the final examination.

## System Features

| Feature | Intended behavior | Progress 3 status |
| --- | --- | --- |
| Create | Add a record with a unique ID | **Implemented in menu 1** |
| Read | Display all records and view details by ID | Placeholder; planned for Progress 4 |
| Update | Edit an existing record | Placeholder; planned for Progress 5 |
| Delete | Remove a record after confirmation | Placeholder; planned for Progress 5 |
| Search | Search records and apply an additional filter | Placeholder; planned for Progress 6 |
| Calculate Ticket Price | Calculate the amount due with category adjustments and discounts | **Implemented** |
| Exit | Stop the menu loop | **Implemented** |

## Data Entities

All three arrays start empty. Menu 1 adds ticket types to `tickets` during the current session. Running the calculator does not add a transaction.

| Entity | Properties defined in code |
| --- | --- |
| `Ticket` | `ticketId`, `ticketType`, `price`, `isActive` |
| `Customer` | `customerId`, `customerName` |
| `Transaction` | `transactionId`, `ticketId`, `customerId`, `quantity`, `totalPrice` |

A separate `TicketCalculation` interface holds member status, day/category selections, price, discount, and total payment for one calculation. The entity and workflow design may be refined as CRUD is implemented; related documentation should be updated consistently.

## Pricing Rules (Current Calculator)

| Selection | Price or adjustment |
| --- | ---: |
| Weekday | Rp20,000 |
| Weekend | Rp30,000 |
| Holiday | Rp40,000 |
| Child | −Rp5,000 |
| Student | −Rp3,000 |
| Adult | No reduction |
| Member discount | 10% only if adjusted price is at least Rp30,000 |

Membership accepts `yes` or `no`. Day and category choices accept `1`, `2`, or `3`.

## Team Members and Progress 1 Contributions

| Name | Student ID (NIM) | GitHub | Verified Progress 1 contribution |
| --- | --- | --- | --- |
| M. Ridho Alfaridzi Nasution (Team Leader) | 263140700111027 | [@dhoengineer](https://github.com/dhoengineer) | Project proposal and team responsibilities — [PR #4](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/4) |
| Ossamah Ale Ibaraja | 263140707111047 | [@aleewv](https://github.com/aleewv) | Repository & Setup: created the `Hello console` entry point, configured TypeScript, and organized the reports — [PR #1](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/1), [PR #2](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/2), [PR #6](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/6) |
| Melinda Sri Cahyani Situmorang | 263140700111004 | [@gargantua-rus](https://github.com/gargantua-rus) | Initial reports uploaded — [Project Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/ac4aabe), [Progress Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/6f18569) |

The Progress 1 milestone initially used a `Hello console` entry point. That entry point has since been replaced by the Progress 2 main menu.

## Progress 2 — Main Menu and Ticket Calculator

**Deadline:** Friday, 27 November 2026, 23:59 WIB.

Ossamah Ale Ibaraja implemented the repeating menu and ticket calculator in [PR #7](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7). Melinda uploaded the [flowchart](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/cbfafce), and Ridho added [contributor comments](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/313bd2e).

The main application lives in [`src/index.ts`](src/index.ts). Progress 2 introduces:

- A repeating main menu using `while` and `switch`, with options 1–7 and Exit (`0`).
- A message for invalid menu choices and a pause before returning to the menu.
- Typed interfaces, arrays for planned data storage, and ten typed functions.
- A working ticket price calculator based on the existing UTS logic.
- Input validation for membership, day, and visitor category.
- Explanatory comments in Indonesian as required by the lecturer.

At the end of Progress 2, menu options 1–6 displayed placeholder messages.

### Progress 2 GitHub Evidence

- [PR #7 — Main menu and calculator](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7)
- [PR #8 — Synchronize existing Progress 1 content into develop](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/8)
- [PR #9 — Integrate Progress 2 into main](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/9)

- [PR #10 — Update the report, README and flowchart](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/10)
- [PR #11 — Revise both reports in develop](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/11)
- [PR #12 — Integrate the reports into main](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/12)

The reports are in `docs/`. The Project Report includes the flowchart and test screenshot. The standalone flowchart is `swimming_pool_flowchart.png`. Their final contents should be checked by the team before submission.

## Progress 3 — Create Ticket

Menu 1 saves a ticket type and price in the `tickets` array for the current session. The program generates a unique ID and displays the saved ticket with Active status. In testing, Weekday at Rp20,000 received ID `TKT-0001`. Entering `-1000` for Weekend displayed a validation error and a prompt to return to the menu.

- Ridho implemented Create Ticket and ID generation in [PR #15](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/15).
- Melinda submitted ticket validation in [PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16).
- Ale integrated the validation in `src/index.ts`, tested menu 1, and [reviewed PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16#pullrequestreview-6111095270).

See the [Project Report](docs/UAS_T1A_Kelompok-01.docx) for both test screenshots and the [Progress 3 report](docs/UAS_T1A_Kelompok-01_Progress-3.docx) for the milestone summary.

## How to Install and Run

From the project root:

```bash
npm install
npx tsc
node dist/index.js
```

The application displays a menu headed:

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

## Manual Testing — Progress 3

Enter each response separately at the corresponding terminal prompt.

| Test | Input sequence | Expected result |
| --- | --- | --- |
| Invalid menu input | `9` | Invalid menu message, then Enter prompt |
| Create (fresh session) | `1`, `Weekday`, `20000` | Active ticket `TKT-0001` is created |
| Negative price | `1`, `Weekend`, `-1000` | Price error and Enter prompt |
| Read placeholder | `2` | View All Tickets is planned for a later progress |
| Member calculator | `7`, `yes`, `3`, `3` | Price Rp40,000; discount Rp4,000; total Rp36,000 |
| Nonmember calculator | `7`, `no`, `1`, `1` | Price Rp15,000; discount Rp0; total Rp15,000 |
| Exit | `0` | Goodbye message and program ends |

The main menu returns after each action other than Exit.

## Progress 4: Read all/by ID. 
Menus 2 and 3 replace the earlier placeholders. Both show a friendly message when no tickets exist yet.

Menu 2 — View All Tickets (viewAllTickets)

Loops through the tickets array with for...of and prints the ID, type, price and status (Active / Inactive) of each ticket.
Prints the total number of tickets.
Calculates the average ticket price with a for loop. The result is shown as a whole number when possible, otherwise with 2 decimal places. This part was contributed by Ossamah Ale Ibaraja (marked in the code comments).

Menu 3 — View Ticket by ID (viewTicketById)

Asks for a ticket ID, trims it and compares it case-insensitively.
Uses Array.find() to locate the ticket and shows its details.
Shows Ticket ID not found. when there is no match.

Example output of menu 2 with two tickets:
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

## Progress 5: Update and Delete. 

Menu 4 — Update Ticket (updateTicket)

Finds the ticket by ID with Array.find() (case-insensitive) and shows its current data.
Asks for a new ticket type, price and status (active / inactive). Pressing Enter keeps the current value.
Validates each new value with the shared validation functions.
Holds new values in temporary variables first, so an invalid input cancels the whole update and nothing is changed.
Prints No changes were made. when every field is left unchanged.
Otherwise saves the changes and displays the updated ticket

Menu 5 — Delete Ticket (deleteTicket)

Finds the ticket's position with Array.findIndex() (case-insensitive ID).
Displays the ticket that is about to be deleted.
Asks Y/N in a loop until the answer is valid.
N cancels the deletion. Y removes the ticket with Array.splice() and shows the remaining ticket count.

## Progress 6: Search and completion of required loops and array operations. 



## Progress 7: Final report, GitHub evidence, and demonstration readiness.



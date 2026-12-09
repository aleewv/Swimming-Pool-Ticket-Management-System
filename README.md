# Swimming Pool Ticket Management System

Fundamentals of Programming Final Examination  
T1A — Group 01 | D3 Information Technology, Universitas Brawijaya

## Project Overview

The Swimming Pool Ticket Management System is a TypeScript console application for ticket officers. Officers can manage the pool's ticket price list and calculate a visitor's payment.

Each ticket record represents a **ticket type**, such as Weekday or Weekend. The program keeps these records in memory during the current session. When the program restarts, the ticket list starts empty again.

## Problem Description

Ticket officers need to keep track of available ticket types and calculate admission prices consistently. The program provides a searchable price list and a calculator that applies day rates, visitor category adjustments, and member discounts.

## System Users

- **Ticket officer:** Creates, views, updates, deletes, and searches ticket types. The officer also uses the calculator to check a visitor's payment.

## Project Objectives

1. Manage ticket types, prices, and availability in one console application.
2. Find ticket records by ID or search for them using keywords and filters.
3. Calculate visitor payments based on the day, visitor category, and membership status.
4. Apply the programming concepts required in the final examination.

## How to Install and Run

Install Node.js and npm. Open a terminal in the project folder that contains `package.json`, then run:

```bash
npm install
npx ts-node src/index.ts
```

The program displays the following menu:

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

For a first test, select `1`, enter `Weekday` as the ticket type, and enter `20000` as the price. Press Enter to return to the menu, then select `2` to see the saved record.

## System Features

| Menu | Feature                | What it does                                                                                                                      |
| ---- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| 1    | Create Ticket          | Saves a ticket type and price, generates a unique ID such as `TKT-0001`, and sets the initial status to Active.                   |
| 2    | View All Tickets       | Displays the ID, type, price, and status of each saved ticket. If tickets exist, it also shows the total count and average price. |
| 3    | View Ticket by ID      | Displays one ticket by its ID. The search accepts uppercase and lowercase letters.                                                |
| 4    | Update Ticket          | Updates a ticket's type, price, or Active/Inactive status. Press Enter to keep a field's current value.                           |
| 5    | Delete Ticket          | Shows the selected ticket and asks for confirmation. `Y` deletes it and `N` cancels.                                              |
| 6    | Search Ticket          | Searches by ticket type or ID and supports filters for status, minimum price, and maximum price. Displays the number of matches.  |
| 7    | Calculate Ticket Price | Calculates one visitor's payment using the day, visitor category, and membership status.                                          |
| 0    | Exit                   | Displays a goodbye message and closes the application.                                                                            |

## Data Entities

| Entity        | Properties defined in the code                                      |
| ------------- | ------------------------------------------------------------------- |
| `Ticket`      | `ticketId`, `ticketType`, `price`, `isActive`                       |
| `Customer`    | `customerId`, `customerName`                                        |
| `Transaction` | `transactionId`, `ticketId`, `customerId`, `quantity`, `totalPrice` |

The `tickets`, `customers`, and `transactions` arrays start empty. Menu 1 adds ticket types to `tickets`. A separate `TicketCalculation` interface holds the inputs and results for one calculation. Using menu 7 does not create a customer or transaction record.

## Pricing Rules

Menu 7 uses the day rates below. It can run even when the ticket list is empty. Editing a price in menu 4 changes the saved ticket record; the calculator continues to use its own day rates.

| Selection       |                                                 Price or adjustment |
| --------------- | ------------------------------------------------------------------: |
| Weekday         |                                                            Rp20,000 |
| Weekend         |                                                            Rp30,000 |
| Holiday         |                                                            Rp40,000 |
| Child           |                                                    Subtract Rp5,000 |
| Student         |                                                    Subtract Rp3,000 |
| Adult           |                                                        No reduction |
| Member discount | 10% if the price after the category adjustment is at least Rp30,000 |

For example, an adult member visiting on a holiday has a price of Rp40,000, a discount of Rp4,000, and a final payment of Rp36,000.

## Team Members and Progress 1 Contributions

| Name                                      | Student ID (NIM) | GitHub                                             | Progress 1 contribution                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------- | ---------------- | -------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| M. Ridho Alfaridzi Nasution (Team Leader) | 263140700111027  | [@dhoengineer](https://github.com/dhoengineer)     | Project proposal and team responsibilities — [PR #4](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/4)                                                                                                                                                                                                                |
| Ossamah Ale Ibaraja                       | 263140707111047  | [@aleewv](https://github.com/aleewv)               | Created the `Hello console` entry point, configured TypeScript, and organized reports — [PR #1](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/1), [PR #2](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/2), [PR #6](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/6) |
| Melinda Sri Cahyani Situmorang            | 263140700111004  | [@gargantua-rus](https://github.com/gargantua-rus) | Uploaded the initial reports — [Project Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/ac4aabe), [Progress Report commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/6f18569)                                                                                           |

Progress 1 used a `Hello console` entry point to check the project setup. In Progress 2, the team replaced it with the main menu.

## Progress 2 — Main Menu and Ticket Calculator

**Deadline:** Friday, 27 November 2026, 23:59 WIB.

Ale implemented the repeating main menu and ticket calculator in [PR #7](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7). Melinda uploaded the [flowchart](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/cbfafce), and Ridho added [contributor comments](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/313bd2e).

At this stage, `src/index.ts` included:

- A repeating menu using `while` and `switch`.
- An invalid-choice message and a pause before returning to the menu.
- Typed interfaces, arrays, and ten typed functions.
- A working calculator based on the original midterm project.
- Input validation for membership, day, and visitor category.
- Explanatory comments in Indonesian.

At the end of Progress 2, menu 7 ran the calculator. Menus 1–6 displayed placeholder messages.

### Progress 2 GitHub Evidence

- [PR #7 — Main menu and calculator](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7)
- [PR #8 — Synchronize Progress 1 content into develop](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/8)
- [PR #9 — Integrate Progress 2 into main](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/9)
- [PR #10 — Update the report, README, and flowchart](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/10)
- [PR #11 — Revise both reports in develop](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/11)
- [PR #12 — Integrate the reports into main](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/12)

## Progress 3 — Create Ticket

Menu 1 introduced ticket creation. The officer enters a ticket type and price, and the program generates an ID, sets the status to Active, and saves the record using `tickets.push()`.

- Ridho implemented ticket creation and ID generation in [PR #15](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/15).
- Melinda submitted ticket validation in [PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16).
- Ale integrated the validation into `src/index.ts`, tested menu 1, and [reviewed PR #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16#pullrequestreview-6111095270).

### Manual Testing at Progress 3

| Test                             | Input                   | Expected result at that stage                                   |
| -------------------------------- | ----------------------- | --------------------------------------------------------------- |
| Invalid menu                     | `9`                     | The program displays an invalid-choice message.                 |
| Create ticket in a fresh session | `1`, `Weekday`, `20000` | The program creates `TKT-0001` with Active status.              |
| Negative price                   | `1`, `Weekend`, `-1000` | The program displays a price error.                             |
| Read placeholder                 | `2`                     | At Progress 3, the program displayed a pending-feature message. |
| Member calculator                | `7`, `yes`, `3`, `3`    | Price Rp40,000, discount Rp4,000, total Rp36,000.               |
| Nonmember calculator             | `7`, `no`, `1`, `1`     | Price Rp15,000, discount Rp0, total Rp15,000.                   |
| Exit                             | `0`                     | The program displays a goodbye message and ends.                |

The [Progress 3 report](docs/UAS_T1A_Kelompok-01_Progress-3.docx) records this milestone.

## Progress 4 — View All Tickets and View Ticket by ID

Menu 2 introduced `viewAllTickets()`. It loops through the `tickets` array with `for...of`, displays each ticket's ID, type, price, and status, and prints the total number of tickets.

Menu 3 introduced `viewTicketById()`. It trims the ID entered by the officer and uses `find()` to locate the matching ticket. For example, `tkt-0001` can match `TKT-0001`. If the ID does not match a record, the program displays `Ticket ID not found.`

Both menus display a message when the ticket list is empty.

## Progress 5 — Update and Delete

**Menu 4 — Update Ticket.** Ridho implemented updates by ID. The officer can change the ticket type, price, or status. Pressing Enter keeps the current value. The program validates the proposed changes before saving them.

**Menu 5 — Delete Ticket.** Melinda implemented deletion with confirmation. The program uses `findIndex()` to locate the ticket and displays its details. Entering `N` cancels the operation. Entering `Y` removes one record using `splice()` and displays the remaining ticket count.

Ale integrated and tested both features in `src/index.ts`.

- [Melinda's ticket deletion commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/bcdd6c83)
- [Ale's integration commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/2b19334b)
- [PR #25 — Integrate Update and Delete into main](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/25)
- [PR #26 — Finalize Progress 5 documentation](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/26)

## Progress 6 — Search Ticket and Average Ticket Price

**Menu 6 — Search Ticket.** Ridho implemented keyword search by ticket type or ID. The search ignores letter case and supports optional status and price filters. The program uses `filter()` to collect matching tickets, displays their details, and prints the result count. If nothing matches, it displays `No tickets found matching your search criteria.` and `Total results found: 0`.

**Menu 2 — Average ticket price.** Ale added a `for` loop that adds up the saved prices and divides the sum by the number of tickets. For example, Weekday at Rp20,000 and Weekend at Rp30,000 give an average of Rp25,000. Ale also tested the integrated search feature.

- [Ridho's Search Ticket commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/e157f365)
- [Ale's arithmetic and ticket statistics commit](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/b67fdf4)
- [PR #27 — Complete Progress 6 Integration](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/27)

## Progress 7 — Final Report, README, and Project Backup

| Team member                    | Assigned task                                                                                                |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| M. Ridho Alfaridzi Nasution    | Check CRUD and Search, test the final program, and verify the programming requirements.                      |
| Melinda Sri Cahyani Situmorang | Finalize the Project Report, including the flowchart, material mapping, team contributions, and screenshots. |
| Ossamah Ale Ibaraja            | Update the README and prepare the final project ZIP without `node_modules`.                                  |

Each member prepares to explain and modify their own code during the demonstration.

## Screenshots

### Menu 2 — View All Tickets

![Ticket list and average price](docs/screenshots/view-all.png)

### Menu 6 — Search Ticket

![Search results for WEEK](docs/screenshots/search-ticket.png)

## Project Files

- [Main program](src/index.ts)
- [Project Report](docs/UAS_T1A_Kelompok-01.docx)
- [Project flowchart](swimming_pool_flowchart.png)
- [Reports folder](docs/)

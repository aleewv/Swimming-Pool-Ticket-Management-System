# Swimming Pool Ticket Management System

Fundamentals of Programming Final Examination  
T1A — Group 01  
D3 Information Technology — Universitas Brawijaya  
2026

## 1. Project Overview

Swimming Pool Ticket Management System is a TypeScript console application developed as a team project for the Fundamentals of Programming final examination.

The application helps swimming pool ticket officers manage ticket records and calculate visitor payments based on the selected day, visitor category, and membership status.

The system provides Create, Read, Update, Delete, Search, and Ticket Price Calculation features.

## 2. Problem Description

Manual swimming pool ticket management can cause errors in price calculations and ticket records.

This application helps reduce these problems by providing automatic price calculations, input validation, ticket management, and search features through a simple console menu.

## 3. System Users

- **Administrator:** Manages ticket records, including creating, viewing, updating, deleting, and searching tickets.
- **Ticket Officer:** Calculates ticket prices and views available ticket records.

## 4. Project Objectives

1. Simplify swimming pool ticket price calculations.
2. Calculate ticket prices based on the selected day and visitor category.
3. Apply membership discounts consistently.
4. Implement CRUD and Search features.
5. Reduce input errors through validation.
6. Apply programming concepts required in the final examination.

## 5. System Features

| Menu | Feature                | Description                                           | Status      |
| ---- | ---------------------- | ----------------------------------------------------- | ----------- |
| 1    | Create Ticket          | Create a ticket with an automatically generated ID    | Implemented |
| 2    | View All Tickets       | Display all tickets, total tickets, and average price | Implemented |
| 3    | View Ticket by ID      | Display a specific ticket using its ID                | Implemented |
| 4    | Update Ticket          | Update ticket type, price, and status                 | Implemented |
| 5    | Delete Ticket          | Delete a ticket after confirmation                    | Implemented |
| 6    | Search Ticket          | Search and filter ticket records                      | Implemented |
| 7    | Calculate Ticket Price | Calculate visitor payments and member discounts       | Implemented |
| 0    | Exit                   | Close the application                                 | Implemented |

## 6. Technologies Used

- TypeScript
- Node.js
- readline-sync
- ts-node
- Git
- GitHub
- Visual Studio Code

## 7. Installation and Running Instructions

### Requirements

- Node.js
- npm
- Git (optional)

### Clone the Repository

```bash
git clone https://github.com/aleewv/Swimming-Pool-Ticket-Management-System.git
cd Swimming-Pool-Ticket-Management-System
```

### Install Dependencies

```bash
npm install
```

### Run the Application

```bash
npx ts-node src/index.ts
```

### Check TypeScript Compilation

```bash
npx tsc --noEmit
```

## 8. Main Menu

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

The application returns to the main menu after each operation until the user selects Exit.

## 9. Data Entities

| Entity            | Properties                                                                       |
| ----------------- | -------------------------------------------------------------------------------- |
| Ticket            | ticketId, ticketType, price, isActive                                            |
| Customer          | customerId, customerName                                                         |
| Transaction       | transactionId, ticketId, customerId, quantity, totalPrice                        |
| TicketCalculation | memberStatus, isMember, dayChoice, categoryChoice, price, discount, totalPayment |

Ticket records are stored in an array during the current application session.

The Customer and Transaction entities are part of the initial system design. The ticket price calculator does not automatically create a transaction record.

The application does not use a database, so ticket records are not permanently stored after the program is closed.

## 10. Ticket Pricing Rules

### Base Price

| Day     |    Price |
| ------- | -------: |
| Weekday | Rp20,000 |
| Weekend | Rp30,000 |
| Holiday | Rp40,000 |

### Visitor Category

| Category | Price Adjustment |
| -------- | ---------------: |
| Child    |         -Rp5,000 |
| Student  |         -Rp3,000 |
| Adult    |     No reduction |

### Membership Discount

Members receive a 10% discount when the adjusted ticket price is at least Rp30,000.

### Example Calculation

```text
Day             : Holiday
Category        : Adult
Membership      : Yes

Ticket Price    : Rp40000
Discount        : Rp4000
Total Payment   : Rp36000
```

## 11. Programming Concepts

| Programming Concept     | Implementation                                              |
| ----------------------- | ----------------------------------------------------------- |
| Variables and constants | Ticket data, prices, counters, and discount values          |
| Data types              | string, number, and boolean                                 |
| Arithmetic operators    | Ticket prices, discounts, average prices, and ID generation |
| Comparison operators    | Input validation and price comparison                       |
| Logical operators       | Input validation and ticket filtering                       |
| Compound assignment     | Counter, price, discount, and average calculations          |
| If and else if          | Validation and decision-making                              |
| Nested if               | Ticket price calculation                                    |
| Switch case             | Main menu and price selection                               |
| For loop                | Average ticket price calculation                            |
| While loop              | Repeating main menu                                         |
| Do while loop           | Unique ticket ID generation                                 |
| For of loop             | Displaying ticket records                                   |
| forEach                 | Processing ticket data                                      |
| Functions               | Modular program operations                                  |
| Interfaces              | Structured data entities                                    |
| Array of objects        | Ticket record storage                                       |
| push()                  | Adding ticket records                                       |
| find()                  | Finding a ticket by ID                                      |
| findIndex()             | Finding a ticket position                                   |
| filter()                | Searching and filtering tickets                             |
| splice()                | Deleting ticket records                                     |
| some()                  | Checking duplicate ticket IDs                               |

## 12. Team Members and Contributions

| Name                                      | Student ID (NIM) | GitHub                                             | Main Contributions                                                                                                                                                             |
| ----------------------------------------- | ---------------- | -------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| M. Ridho Alfaridzi Nasution (Team Leader) | 263140700111027  | [@dhoengineer](https://github.com/dhoengineer)     | Project planning, Create Ticket, ID generation, Search Ticket, and final code quality                                                                                          |
| Ossamah Ale Ibaraja                       | 263140707111047  | [@aleewv](https://github.com/aleewv)               | Repository setup, main menu, ticket calculator, code integration, average price calculation, arithmetic operators, testing, flowcharts, README, and project backup preparation |
| Melinda Sri Cahyani Situmorang            | 263140700111004  | [@gargantua-rus](https://github.com/gargantua-rus) | Initial reports, flowchart, ticket input validation, and final report preparation                                                                                              |

All team members participate in project development, Git contributions, pull requests, code reviews, testing, and demonstration preparation.

## 13. Development Progress

### Progress 1 — Project Setup and Planning

- Created the public GitHub repository.
- Configured the TypeScript project.
- Created the initial application entry point.
- Prepared project documentation.
- Defined team responsibilities and system requirements.

GitHub evidence:

- [Pull Request #1](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/1)
- [Pull Request #2](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/2)
- [Pull Request #4](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/4)
- [Pull Request #6](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/6)

### Progress 2 — Main Menu and Ticket Calculator

- Implemented the repeating main menu.
- Implemented ticket price calculation.
- Added membership discounts.
- Added day and visitor category selections.
- Added input validation.
- Prepared the initial flowchart and updated reports.

GitHub evidence:

- [Pull Request #7](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/7)
- [Pull Request #8](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/8)
- [Pull Request #9](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/9)
- [Pull Request #10](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/10)
- [Pull Request #11](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/11)
- [Pull Request #12](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/12)

### Progress 3 — Create Ticket

- Implemented ticket creation.
- Added automatic ticket ID generation.
- Added ticket type and price validation.
- Stored ticket records in the tickets array.
- Displayed newly created ticket information.
- Tested valid and invalid inputs.

GitHub evidence:

- [Pull Request #15](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/15)
- [Pull Request #16](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/16)

### Progress 4 — Read Ticket

Menu 2 — View All Tickets:

- Displays all ticket records.
- Displays ticket ID, type, price, and status.
- Displays the total number of tickets.
- Handles empty ticket records.

Menu 3 — View Ticket by ID:

- Searches for a specific ticket using its ID.
- Supports case-insensitive ID matching.
- Displays ticket details when found.
- Displays an appropriate message when the ticket is not found.

### Progress 5 — Update and Delete Ticket

Menu 4 — Update Ticket:

- Finds an existing ticket by ID.
- Displays the current ticket information.
- Allows the user to update the ticket type, price, and status.
- Keeps the current value when the user leaves an optional update input empty.
- Validates new ticket information before saving.

Menu 5 — Delete Ticket:

- Finds the ticket by ID.
- Displays the ticket before deletion.
- Requires user confirmation.
- Cancels deletion when the user selects No.
- Removes the ticket using the splice() method.

GitHub evidence:

- [Pull Request #25](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/25)

### Progress 6 — Search and Programming Requirements

- Implemented ticket search and filtering.
- Added case-insensitive search.
- Completed the required array operations.
- Completed the required arithmetic operators.
- Implemented and refined the average ticket price calculation.
- Tested search results and average ticket prices.

The Search Ticket feature was contributed by M. Ridho Alfaridzi Nasution.

The average ticket price calculation and arithmetic operator requirements were contributed by Ossamah Ale Ibaraja.

GitHub evidence:

- [Search Ticket implementation](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/e157f365)
- [Average price and arithmetic operators](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commit/b67fdf4)
- [Pull Request #27](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pull/27)

### Progress 7 — Finalization

The final stage focuses on:

- Completing and reviewing all program features.
- Improving code quality and readability.
- Checking Indonesian code comments.
- Updating the final project report.
- Completing the README documentation.
- Preparing program screenshots.
- Preparing the final project backup without node_modules.
- Preparing the team demonstration and individual code explanation.

## 14. Manual Testing

| Test                  | Input or Action                               | Expected Result               |
| --------------------- | --------------------------------------------- | ----------------------------- |
| Invalid menu          | Enter 9                                       | Invalid menu message          |
| Create Ticket         | Weekday, 20000                                | New ticket with a unique ID   |
| Invalid ticket type   | Empty ticket type                             | Validation error              |
| Invalid ticket price  | -1000                                         | Validation error              |
| View All Tickets      | Select menu 2                                 | Ticket list and average price |
| View Ticket by ID     | Enter TKT-0001                                | Ticket details                |
| Invalid ticket ID     | Enter an unknown ID                           | Ticket not found message      |
| Update Ticket         | Select an existing ticket and change its data | Updated ticket information    |
| Delete Ticket         | Confirm deletion with Y                       | Ticket removed                |
| Cancel Delete         | Confirm deletion with N                       | Ticket remains unchanged      |
| Search Ticket         | Search for WEEK                               | Matching ticket records       |
| Member Calculation    | Holiday, Adult, Yes                           | Total payment Rp36,000        |
| Nonmember Calculation | Weekday, Child, No                            | Total payment Rp15,000        |
| Exit                  | Select menu 0                                 | Application closes            |

Ticket records must be created before testing the Read, Update, Delete, and Search features.

## 15. Screenshots

### Menu 2 — View All Tickets

The application displays all available tickets, the total number of tickets, and the average ticket price.

Example:

- Weekday: Rp20,000
- Weekend: Rp30,000
- Total tickets: 2
- Average ticket price: Rp25,000

![Ticket list and average price](docs/screenshots/view-all.png)

### Menu 6 — Search Ticket

The application searches ticket records based on the entered keyword.

Searching for WEEK displays the matching Weekday and Weekend ticket records.

![Search results for WEEK](docs/screenshots/search-ticket.png)

## 16. Project Files

| File or Folder              | Description                            |
| --------------------------- | -------------------------------------- |
| src/index.ts                | Main TypeScript application            |
| docs/                       | Project documentation and screenshots  |
| docs/screenshots/           | Program screenshots                    |
| README.md                   | Project information and instructions   |
| package.json                | Project configuration and dependencies |
| package-lock.json           | Dependency version information         |
| tsconfig.json               | TypeScript configuration               |
| .gitignore                  | Files excluded from Git                |
| swimming_pool_flowchart.png | Application flowchart                  |

The node_modules and dist folders are not required in the submitted project backup.

## 17. Project Documentation

- [Project Report](docs/UAS_T1A_Kelompok-01.docx)
- [System Flowchart](swimming_pool_flowchart.png)
- [GitHub Pull Requests](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/pulls?q=is%3Apr)
- [GitHub Commit History](https://github.com/aleewv/Swimming-Pool-Ticket-Management-System/commits/main/)

## 18. Conclusion

The Swimming Pool Ticket Management System provides a simple console-based solution for managing swimming pool ticket records and calculating visitor payments.

The project applies fundamental programming concepts, including operators, conditional statements, loops, functions, interfaces, and array operations.

Through this project, all team members practice collaborative software development using Git and GitHub.

---

Developed by Group 01 — T1A  
D3 Information Technology  
Faculty of Vocational Studies  
Universitas Brawijaya  
2026

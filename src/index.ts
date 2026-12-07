import * as readline from "readline-sync";

// Konstanta diskon member untuk perhitungan harga tiket
const MEMBER_DISCOUNT: number = 10 / 100;

// Entitas utama tiket untuk fitur CRUD pada progress berikutnya
interface Ticket {
  ticketId: string;
  ticketType: string;
  price: number;
  isActive: boolean;
}

// Entitas pelanggan berdasarkan rancangan awal kelompok
interface Customer {
  customerId: string;
  customerName: string;
}

// Entitas transaksi berdasarkan rancangan awal kelompok
interface Transaction {
  transactionId: string;
  ticketId: string;
  customerId: string;
  quantity: number;
  totalPrice: number;
}

// Data sementara untuk satu kali perhitungan harga tiket
interface TicketCalculation {
  memberStatus: string;
  isMember: boolean;
  dayChoice: number;
  categoryChoice: number;
  price: number;
  discount: number;
  totalPayment: number;
}

// Array untuk menyimpan data pada fitur CRUD dan Search
const tickets: Ticket[] = [];
const customers: Customer[] = [];
const transactions: Transaction[] = [];

// Variabel untuk menghasilkan ID tiket secara otomatis
let ticketIdCounter: number = 1;

// Validasi 1: Cek ID udah dipakai atau belum (huruf besar/kecil dianggap sama)
function isTicketIdDuplicate(ticketId: string): boolean {
  return tickets.some(
    (ticket) => ticket.ticketId.toLowerCase() === ticketId.trim().toLowerCase(),
  );
}

// Validasi 2: Cek jenis tiket, balikin pesan error atau null kalau aman
function validateTicketType(ticketType: string): string | null {
  if (ticketType.trim() === "") {
    return "Ticket type cannot be empty.";
  }

  return null;
}

// Validasi 3: Cek harga (kosong, bukan angka, minus, nol, desimal), balikin pesan error atau null kalau aman
function validateTicketPrice(priceInput: string): string | null {
  const trimmedInput: string = priceInput.trim();

  if (trimmedInput === "") {
    return "Ticket price cannot be empty.";
  }

  const price: number = Number(trimmedInput);

  if (!Number.isFinite(price)) {
    return "Ticket price must be a number.";
  }

  if (price < 0) {
    return "Ticket price cannot be negative.";
  }

  if (price === 0) {
    return "Ticket price must be greater than zero.";
  }

  if (!Number.isInteger(price)) {
    return "Ticket price must be a whole number.";
  }

  return null;
}

// Validasi 4: Cek semua data tiket sebelum disimpan, balikin list error (kosong = valid)
function validateTicket(ticket: Ticket): string[] {
  const errors: string[] = [];

  // ID: nggak boleh kosong dan nggak boleh dobel
  if (ticket.ticketId.trim() === "") {
    errors.push("Ticket ID cannot be empty.");
  } else if (isTicketIdDuplicate(ticket.ticketId)) {
    errors.push("Ticket ID " + ticket.ticketId + " already exists.");
  }

  // Jenis tiket
  const typeError: string | null = validateTicketType(ticket.ticketType);
  if (typeError !== null) {
    errors.push(typeError);
  }

  // Harga
  const priceError: string | null = validateTicketPrice(String(ticket.price));
  if (priceError !== null) {
    errors.push(priceError);
  }

  return errors;
}

// Fungsi 1: Membuat ID tiket yang unik
// Dikerjakan oleh M. Ridho Alfaridzi Nasution
function generateTicketId(): string {
  let ticketId: string;

  do {
    ticketId = "TKT-" + String(ticketIdCounter).padStart(4, "0");
    ticketIdCounter += 1;
  } while (isTicketIdDuplicate(ticketId));

  return ticketId;
}

// Fungsi 2: Menambahkan jenis tiket baru
// Dikerjakan oleh M. Ridho Alfaridzi Nasution
function createTicket(): void {
  console.log("\n=== CREATE NEW TICKET ===");

  // Meminta petugas memasukkan jenis tiket
  const ticketType: string = readline.question("Enter ticket type: ").trim();

  // Cek jenis tiket
  const typeError: string | null = validateTicketType(ticketType);
  if (typeError !== null) {
    console.log("Invalid ticket type! " + typeError);
    return;
  }

  // Meminta petugas memasukkan harga tiket
  const priceInput: string = readline.question("Enter ticket price: ").trim();

  // Cek harga tiket
  const priceError: string | null = validateTicketPrice(priceInput);
  if (priceError !== null) {
    console.log("Invalid ticket price! " + priceError);
    return;
  }

  const price: number = Number(priceInput);

  // Membuat ID tiket secara otomatis
  const ticketId: string = generateTicketId();

  // Membuat objek tiket baru
  const newTicket: Ticket = {
    ticketId: ticketId,
    ticketType: ticketType,
    price: price,
    isActive: true,
  };

  // Cek semua data (termasuk ID dobel) sebelum disimpan
  const validationErrors: string[] = validateTicket(newTicket);
  if (validationErrors.length > 0) {
    console.log("\nTicket could not be created:");
    validationErrors.forEach((error) => console.log("- " + error));
    return;
  }

  // Menyimpan tiket ke dalam array menggunakan push()
  tickets.push(newTicket);

  // Menampilkan informasi tiket yang berhasil ditambahkan
  console.log("\nTicket successfully created!");
  console.log("============================");
  console.log("Ticket ID   : " + newTicket.ticketId);
  console.log("Ticket Type : " + newTicket.ticketType);
  console.log("Price       : Rp" + newTicket.price);
  console.log("Status      : Active");
  console.log("============================");
}

// Fungsi 3: Membuat data perhitungan kosong untuk transaksi baru
function createEmptyCalculation(): TicketCalculation {
  return {
    memberStatus: "",
    isMember: false,
    dayChoice: 0,
    categoryChoice: 0,
    price: 0,
    discount: 0,
    totalPayment: 0,
  };
}

// Fungsi 4: Menentukan harga dasar tiket berdasarkan pilihan hari
function getDayPrice(dayChoice: number): number {
  switch (dayChoice) {
    case 1:
      return 20000;

    case 2:
      return 30000;

    case 3:
      return 40000;

    default:
      return 0;
  }
}

// Fungsi 5: Menyesuaikan harga tiket berdasarkan kategori pengunjung
function applyCategoryAdjustment(
  currentPrice: number,
  categoryChoice: number,
): number {
  let adjustedPrice: number = currentPrice;

  switch (categoryChoice) {
    case 1:
      adjustedPrice -= 5000;
      break;

    case 2:
      adjustedPrice -= 3000;
      break;

    case 3:
      break;

    default:
      break;
  }

  return adjustedPrice;
}

// Fungsi 6: Menghitung diskon member jika memenuhi syarat
// Disempurnakan oleh M. Ridho Alfaridzi Nasution
function calculateMemberDiscount(price: number, isMember: boolean): number {
  let discount: number = 0;

  if (isMember && price >= 30000) {
    discount = price;
    discount *= MEMBER_DISCOUNT;
  }

  return discount;
}

// Fungsi 7: Menghitung total pembayaran akhir
function calculateTotalPayment(price: number, discount: number): number {
  return price - discount;
}

// Fungsi 8: Menampilkan hasil perhitungan tiket di terminal
function printTicketReceipt(ticket: TicketCalculation): void {
  console.log("\n=== SWIMMING POOL TICKET ===");
  console.log("Price: Rp" + ticket.price);
  console.log("Member Discount: Rp" + ticket.discount);
  console.log("Total Payment: Rp" + ticket.totalPayment);
}

// Fungsi 9: Menjalankan proses perhitungan harga tiket
function startTicketOrder(): void {
  const ticket: TicketCalculation = createEmptyCalculation();

  // Meminta dan memvalidasi status member
  ticket.memberStatus = readline
    .question("\nAre you a member? (yes/no): ")
    .trim()
    .toLowerCase();

  if (ticket.memberStatus !== "yes" && ticket.memberStatus !== "no") {
    console.log("Invalid input! Please answer yes or no.");
    return;
  }

  ticket.isMember = ticket.memberStatus === "yes";

  // Menampilkan pilihan hari yang tersedia
  console.log("\n=== SELECT DAY ===");
  console.log("1. Weekday - Rp20000");
  console.log("2. Weekend - Rp30000");
  console.log("3. Holiday - Rp40000");

  // Meminta pengguna memilih hari
  const dayInput: string = readline.question("Choose a day (1-3): ").trim();
  ticket.dayChoice = Number(dayInput);

  // Memvalidasi pilihan hari (input kosong tidak diterima)
  if (
    dayInput !== "" &&
    Number.isInteger(ticket.dayChoice) &&
    ticket.dayChoice >= 1 &&
    ticket.dayChoice <= 3
  ) {
    ticket.price = getDayPrice(ticket.dayChoice);

    // Menampilkan pilihan kategori pengunjung
    console.log("\n=== VISITOR CATEGORY ===");
    console.log("1. Child");
    console.log("2. Student");
    console.log("3. Adult");

    // Meminta pengguna memilih kategori pengunjung
    const categoryInput: string = readline
      .question("Choose a category (1-3): ")
      .trim();
    ticket.categoryChoice = Number(categoryInput);

    // Memvalidasi pilihan kategori pengunjung (input kosong tidak diterima)
    if (
      categoryInput !== "" &&
      Number.isInteger(ticket.categoryChoice) &&
      ticket.categoryChoice >= 1 &&
      ticket.categoryChoice <= 3
    ) {
      // Menyesuaikan harga berdasarkan kategori yang dipilih
      ticket.price = applyCategoryAdjustment(
        ticket.price,
        ticket.categoryChoice,
      );

      // Memastikan harga tiket lebih dari nol
      if (ticket.price > 0) {
        // Menghitung diskon member jika memenuhi syarat
        ticket.discount = calculateMemberDiscount(
          ticket.price,
          ticket.isMember,
        );

        // Menghitung total pembayaran setelah diskon
        ticket.totalPayment = calculateTotalPayment(
          ticket.price,
          ticket.discount,
        );

        // Menampilkan hasil akhir perhitungan tiket
        printTicketReceipt(ticket);
      } else {
        console.log("Invalid ticket price.");
      }
    } else {
      console.log("Invalid visitor category! Please choose between 1 and 3.");
    }
  } else {
    console.log("Invalid day choice! Please choose between 1 and 3.");
  }
}

// Menampilkan seluruh tiket yang tersimpan
function viewAllTickets(): void {
  console.log("\n=== VIEW ALL TICKETS ===");

  // Mengecek apakah data tiket masih kosong
  if (tickets.length === 0) {
    console.log("No tickets available yet. Please create a ticket first.");
    return;
  }

  // Menampilkan setiap tiket menggunakan perulangan for...of
  for (const ticket of tickets) {
    const statusText: string = ticket.isActive ? "Active" : "Inactive";

    console.log("============================");
    console.log("Ticket ID   : " + ticket.ticketId);
    console.log("Ticket Type : " + ticket.ticketType);
    console.log("Price       : Rp" + ticket.price);
    console.log("Status      : " + statusText);
  }

  console.log("============================");
  console.log("Total tickets: " + tickets.length);
  // Menghitung rata-rata harga tiket
  // Dikerjakan oleh Ossamah Ale Ibaraja
  let averagePrice: number = 0;

  for (let i: number = 0; i < tickets.length; i++) {
    averagePrice += tickets[i]!.price;
  }

  averagePrice /= tickets.length;

  if (averagePrice % 1 === 0) {
    console.log("Average ticket price: Rp" + averagePrice);
  } else {
    console.log("Average ticket price: Rp" + averagePrice.toFixed(2));
  }
}

// Menampilkan detail satu tiket berdasarkan ID yang dimasukkan petugas
function viewTicketById(): void {
  console.log("\n=== VIEW TICKET BY ID ===");

  if (tickets.length === 0) {
    console.log("No tickets available yet. Please create a ticket first.");
    return;
  }

  const id: string = readline
    .question("Enter ticket ID: ")
    .trim()
    .toUpperCase();
  const ticket: Ticket | undefined = tickets.find(
    (item) => item.ticketId.toUpperCase() === id,
  );
  if (!ticket) {
    console.log("Ticket ID not found.");
    return;
  }

  console.log("============================");
  console.log("Ticket ID   : " + ticket.ticketId);
  console.log("Ticket Type : " + ticket.ticketType);
  console.log("Price       : Rp" + ticket.price);
  console.log("Status      : " + (ticket.isActive ? "Active" : "Inactive"));
  console.log("============================");
}

// Mengubah data tiket berdasarkan ID, input kosong = field tidak diubah
function updateTicket(): void {
  console.log("\n=== UPDATE TICKET ===");

  // Cek apakah sudah ada data tiket
  if (tickets.length === 0) {
    console.log("No tickets available yet. Please create a ticket first.");
    return;
  }

  // Meminta ID tiket yang akan diubah (huruf besar/kecil dianggap sama)
  const id: string = readline.question("Enter ticket ID to update: ").trim();
  const ticket: Ticket | undefined = tickets.find(
    (item) => item.ticketId.toLowerCase() === id.toLowerCase(),
  );

  if (!ticket) {
    console.log("Ticket ID not found.");
    return;
  }

  // Menampilkan data lama
  console.log("\nCurrent data:");
  console.log("Ticket ID   : " + ticket.ticketId);
  console.log("Ticket Type : " + ticket.ticketType);
  console.log("Price       : Rp" + ticket.price);
  console.log("Status      : " + (ticket.isActive ? "Active" : "Inactive"));
  console.log("\n(Press Enter to keep the current value)");

  // Nilai baru disimpan sementara dulu, supaya data asli tidak berubah
  // kalau ada input yang tidak valid
  let newType: string = ticket.ticketType;
  let newPrice: number = ticket.price;
  let newIsActive: boolean = ticket.isActive;

  // --- Jenis tiket ---
  const typeInput: string = readline
    .question("New ticket type [" + ticket.ticketType + "]: ")
    .trim();

  if (typeInput !== "") {
    const typeError: string | null = validateTicketType(typeInput);
    if (typeError !== null) {
      console.log("Invalid ticket type! " + typeError);
      console.log("Update cancelled. No changes were saved.");
      return;
    }
    newType = typeInput;
  }

  // --- Harga tiket ---
  const priceInput: string = readline
    .question("New ticket price [Rp" + ticket.price + "]: ")
    .trim();

  if (priceInput !== "") {
    const priceError: string | null = validateTicketPrice(priceInput);
    if (priceError !== null) {
      console.log("Invalid ticket price! " + priceError);
      console.log("Update cancelled. No changes were saved.");
      return;
    }
    newPrice = Number(priceInput);
  }

  // --- Status tiket ---
  const statusInput: string = readline
    .question(
      "New status (active/inactive) [" +
        (ticket.isActive ? "Active" : "Inactive") +
        "]: ",
    )
    .trim()
    .toLowerCase();

  if (statusInput !== "") {
    if (statusInput !== "active" && statusInput !== "inactive") {
      console.log("Invalid status! Please enter active or inactive.");
      console.log("Update cancelled. No changes were saved.");
      return;
    }
    newIsActive = statusInput === "active";
  }

  // Cek apakah ada perubahan sama sekali
  if (
    newType === ticket.ticketType &&
    newPrice === ticket.price &&
    newIsActive === ticket.isActive
  ) {
    console.log("\nNo changes were made.");
    return;
  }

  // Semua input valid, baru simpan perubahan
  ticket.ticketType = newType;
  ticket.price = newPrice;
  ticket.isActive = newIsActive;

  // Menampilkan data setelah diperbarui
  console.log("\nTicket successfully updated!");
  console.log("============================");
  console.log("Ticket ID   : " + ticket.ticketId);
  console.log("Ticket Type : " + ticket.ticketType);
  console.log("Price       : Rp" + ticket.price);
  console.log("Status      : " + (ticket.isActive ? "Active" : "Inactive"));
  console.log("============================");
}

// Menghapus tiket berdasarkan ID, dengan konfirmasi (Y/N) sebelum dihapus
function deleteTicket(): void {
  console.log("\n=== DELETE TICKET ===");

  // Cek apakah sudah ada data tiket
  if (tickets.length === 0) {
    console.log("No tickets available yet. Please create a ticket first.");
    return;
  }

  // Meminta ID tiket yang akan dihapus (huruf besar/kecil dianggap sama)
  const id: string = readline.question("Enter ticket ID to delete: ").trim();

  // Mencari posisi (index) tiket di dalam array
  const ticketIndex: number = tickets.findIndex(
    (item) => item.ticketId.toLowerCase() === id.toLowerCase(),
  );

  // Tampilkan pesan jika ID tidak ditemukan
  if (ticketIndex === -1) {
    console.log("Ticket ID " + (id === "" ? "(empty)" : id) + " not found.");
    return;
  }

  const ticket: Ticket | undefined = tickets[ticketIndex];
  if (ticket === undefined) {
    console.log("Ticket not found.");
    return;
  }

  // Menampilkan data tiket yang akan dihapus
  console.log("\nTicket to be deleted:");
  console.log("============================");
  console.log("Ticket ID   : " + ticket.ticketId);
  console.log("Ticket Type : " + ticket.ticketType);
  console.log("Price       : Rp" + ticket.price);
  console.log("Status      : " + (ticket.isActive ? "Active" : "Inactive"));
  console.log("============================");

  // Meminta konfirmasi sampai jawabannya valid (Y/N)
  let confirmation: string = "";
  while (confirmation !== "y" && confirmation !== "n") {
    confirmation = readline
      .question("Are you sure you want to delete this ticket? (Y/N): ")
      .trim()
      .toLowerCase();

    if (confirmation !== "y" && confirmation !== "n") {
      console.log("Invalid input! Please answer Y or N.");
    }
  }

  // Batal jika pengguna menjawab N
  if (confirmation === "n") {
    console.log("Deletion cancelled. The ticket was not deleted.");
    return;
  }

  // Menghapus tiket dari array menggunakan splice() agar array tetap konsisten
  tickets.splice(ticketIndex, 1);

  console.log("\nTicket " + ticket.ticketId + " successfully deleted!");
  console.log("Remaining tickets: " + tickets.length);
}

// Fungsi 10: Mencari tiket berdasarkan kata kunci (case-insensitive) dan filter tambahan (status & rentang harga)
function searchTicket(): void {
  console.log("\n=== SEARCH TICKET ===");

  // Cek apakah sudah ada data tiket yang tersimpan
  if (tickets.length === 0) {
    console.log("No tickets available yet. Please create a ticket first.");
    return;
  }

  // 1. Input kata kunci pencarian (case-insensitive, tekan Enter untuk semua kata kunci)
  const keywordInput: string = readline
    .question("Enter keyword (Ticket Type or ID, press Enter for all): ")
    .trim()
    .toLowerCase();

  // 2. Filter tambahan 1: Status tiket (all / active / inactive)
  const statusInput: string = readline
    .question("Filter by status (all/active/inactive) [all]: ")
    .trim()
    .toLowerCase();

  const statusFilter: string = statusInput === "" ? "all" : statusInput;

  if (
    statusFilter !== "all" &&
    statusFilter !== "active" &&
    statusFilter !== "inactive"
  ) {
    console.log(
      "Invalid status filter! Please enter all, active, or inactive.",
    );
    return;
  }

  // 3. Filter tambahan 2: Rentang harga (Minimum & Maximum Price, opsional)
  const minPriceInput: string = readline
    .question("Enter minimum price (press Enter to skip): ")
    .trim();

  let minPrice: number | null = null;
  if (minPriceInput !== "") {
    const parsedMin: number = Number(minPriceInput);
    if (
      !Number.isFinite(parsedMin) ||
      parsedMin < 0 ||
      !Number.isInteger(parsedMin)
    ) {
      console.log(
        "Invalid minimum price! Please enter a non-negative whole number.",
      );
      return;
    }
    minPrice = parsedMin;
  }

  const maxPriceInput: string = readline
    .question("Enter maximum price (press Enter to skip): ")
    .trim();

  let maxPrice: number | null = null;
  if (maxPriceInput !== "") {
    const parsedMax: number = Number(maxPriceInput);
    if (
      !Number.isFinite(parsedMax) ||
      parsedMax < 0 ||
      !Number.isInteger(parsedMax)
    ) {
      console.log(
        "Invalid maximum price! Please enter a non-negative whole number.",
      );
      return;
    }
    maxPrice = parsedMax;
  }

  // Validasi jika harga minimum lebih besar dari harga maksimum
  if (minPrice !== null && maxPrice !== null && minPrice > maxPrice) {
    console.log(
      "Invalid price range! Minimum price cannot be greater than maximum price.",
    );
    return;
  }

  // Menyaring tiket berdasarkan kata kunci, status, dan rentang harga
  const searchResults: Ticket[] = tickets.filter((ticket) => {
    // Pencocokan kata kunci secara case-insensitive pada ticketType atau ticketId
    const matchesKeyword: boolean =
      keywordInput === "" ||
      ticket.ticketType.toLowerCase().includes(keywordInput) ||
      ticket.ticketId.toLowerCase().includes(keywordInput);

    // Pencocokan filter status
    const matchesStatus: boolean =
      statusFilter === "all" ||
      (statusFilter === "active" && ticket.isActive) ||
      (statusFilter === "inactive" && !ticket.isActive);

    // Pencocokan filter rentang harga
    const matchesMinPrice: boolean =
      minPrice === null || ticket.price >= minPrice;
    const matchesMaxPrice: boolean =
      maxPrice === null || ticket.price <= maxPrice;

    return (
      matchesKeyword && matchesStatus && matchesMinPrice && matchesMaxPrice
    );
  });

  // Menampilkan pesan jika tidak ada hasil yang ditemukan
  if (searchResults.length === 0) {
    console.log("\nNo tickets found matching your search criteria.");
    console.log("Total results found: 0");
    return;
  }

  // Menampilkan daftar tiket yang ditemukan beserta jumlah hasilnya
  console.log("\nSearch results:");
  for (const ticket of searchResults) {
    const statusText: string = ticket.isActive ? "Active" : "Inactive";

    console.log("============================");
    console.log("Ticket ID   : " + ticket.ticketId);
    console.log("Ticket Type : " + ticket.ticketType);
    console.log("Price       : Rp" + ticket.price);
    console.log("Status      : " + statusText);
  }

  console.log("============================");
  console.log("Total results found: " + searchResults.length);
}

// Fungsi 11: Menampilkan menu utama dan jumlah data yang tersimpan
function showMainMenu(): void {
  console.log("\n=== SWIMMING POOL TICKET MANAGEMENT ===");
  console.log("1. Create Ticket");
  console.log("2. View All Tickets");
  console.log("3. View Ticket by ID");
  console.log("4. Update Ticket");
  console.log("5. Delete Ticket");
  console.log("6. Search Ticket");
  console.log("7. Calculate Ticket Price");
  console.log("0. Exit");

  console.log(
    "Saved records: " +
      tickets.length +
      " tickets, " +
      customers.length +
      " customers, " +
      transactions.length +
      " transactions",
  );
}

// Fungsi 12: Mengulang menu utama sampai pengguna memilih Exit
// Disempurnakan oleh M. Ridho Alfaridzi Nasution
function main(): void {
  let menuChoice: string = "";

  while (menuChoice !== "0") {
    // Menampilkan menu utama
    showMainMenu();

    // Meminta pengguna memasukkan pilihan menu
    menuChoice = readline.question("Select menu: ").trim();

    // Menjalankan fitur sesuai pilihan pengguna
    switch (menuChoice) {
      case "1":
        createTicket();
        break;

      case "2":
        viewAllTickets();
        break;

      case "3":
        viewTicketById();
        break;

      case "4":
        updateTicket();
        break;

      case "5":
        deleteTicket();
        break;

      case "6":
        searchTicket();
        break;

      case "7":
        startTicketOrder();
        break;

      case "0":
        console.log("Thank you for visiting! Goodbye.");
        break;

      default:
        console.log("Invalid menu choice! Please select a valid menu.");
        break;
    }

    // Memberikan jeda sebelum kembali ke menu utama
    if (menuChoice !== "0") {
      readline.question("\nPress Enter to return to the main menu...");
    }
  }
}

// Memulai program dengan menjalankan fungsi utama
main();

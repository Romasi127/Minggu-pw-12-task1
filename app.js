import express from "express";
// Mengimpor kedua model (Items dan Customer) dari models.js
import { Items, Customer } from "./models/items.js"; 

const app = express();
const hostname = "127.0.0.1";
const port = 3000;

app.set('view engine', 'ejs');
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Mengubah agar kompatibel

// --- RUTE TAMPILAN (VIEW ROUTES) ---

// Halaman Utama: Menampilkan Item dan Customer
app.get("/", async (req, res) => {
    try {
        // Mengambil semua data Item
        const items = await Items.findAll();
        // Mengambil semua data Customer
        const customers = await Customer.findAll();
        
        // Mengirimkan kedua data ke index.ejs
        res.render("index", {
            barang: items,
            customer: customers
        });
    } catch (err) {
        console.error("Error fetching data:", err);
        // Jika ada error, kirim array kosong agar view tidak crash
        res.render("index", {
            barang: [],
            customer: []
        });
    }
});

// Halaman Tambah (Universal Add Data)
app.get("/tambah", (req, res) => {
    res.render("addData");
});

// --- RUTE ITEMS (CRUD) ---

// READ: Halaman Edit Item
app.get("/edit/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const item = await Items.findOne({ where: { id: id } });
        if (item) {
            // Mengirimkan variabel 'barang' ke editData.ejs
            res.render("editData", { barang: item }); 
        } else {
            res.redirect("/");
        }
    } catch (err) {
        console.error("Error fetching item for edit:", err);
        res.redirect("/");
    }
});

// CREATE: API Tambah Item
app.post("/api/items", async (req, res) => {
    const { name, qty_stock, price } = req.body;
    try {
        const result = await Items.create({ name, qty_stock, price });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

// UPDATE: API Edit Item
app.put("/api/items/:id", async (req, res) => {
    const { name, qty_stock, price } = req.body;
    const id = req.params.id;
    try {
        const result = await Items.update({ name, qty_stock, price }, { where: { id: id } });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

// DELETE: API Hapus Item
app.delete("/api/items/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const result = await Items.destroy({ where: { id: id } });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

// --- RUTE CUSTOMERS (CRUD BARU) ---

// READ: Halaman Edit Customer (Menggunakan rute berbeda untuk memuat data Customer)
app.get("/edit-customer/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const customer = await Customer.findOne({ where: { id: id } });
        if (customer) {
            // Mengirimkan variabel 'customer' ke editData.ejs
            res.render("editData", { customer: customer }); 
        } else {
            res.redirect("/");
        }
    } catch (err) {
        console.error("Error fetching customer for edit:", err);
        res.redirect("/");
    }
});

// CREATE: API Tambah Customer
app.post("/api/customers", async (req, res) => {
    const { name, address, phone } = req.body;
    try {
        const result = await Customer.create({ name, address, phone });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

// UPDATE: API Edit Customer
app.put("/api/customers/:id", async (req, res) => {
    const { name, address, phone } = req.body;
    const id = req.params.id;
    try {
        const result = await Customer.update({ name, address, phone }, { where: { id: id } });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

// DELETE: API Hapus Customer
app.delete("/api/customers/:id", async (req, res) => {
    const id = req.params.id;
    try {
        const result = await Customer.destroy({ where: { id: id } });
        res.send(JSON.stringify({ "status": 200, "error": null, "response": result }));
    } catch (err) {
        res.send(JSON.stringify({ "status": 500, "error": err.message, "response": null }));
    }
});

app.listen(port, hostname, () => {
    console.log(`Server running at ${hostname}:${port}`);
});
import { conn, DataTypes } from "./connection.js";

// --- MODEL ITEMS ---
const Items = conn.define("items", {
    name: DataTypes.STRING,
    qty_stock: DataTypes.INTEGER,
    price: DataTypes.INTEGER
}, {
    timestamps: false,
    createdAt: false,
    updatedAt: false
});

// --- MODEL CUSTOMER (BARU) ---
const Customer = conn.define("customers", {
    name: DataTypes.STRING,
    // Mengganti field Item dengan field Customer
    address: DataTypes.STRING,
    phone: DataTypes.STRING 
}, {
    timestamps: false,
    createdAt: false,
    updatedAt: false
});

// Ekspor kedua model
export { Items, Customer };

// Sinkronisasi Kedua Tabel
conn.sync()
.then(() => {
    console.log("Tabel Items dan Customer sudah tersinkronisasi.");
})
.catch(err => {
    console.log("Gagal menyinkronkan tabel.", err);
});
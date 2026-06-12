var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_fs = __toESM(require("fs"), 1);
var import_razorpay = __toESM(require("razorpay"), 1);
var import_vite = require("vite");
var DB_PATH = import_path.default.resolve(process.cwd(), "./db.json");
var DEFAULT_MENU = [
  {
    id: "m1",
    name: "Classic Margherita Pizza",
    description: "Stone-baked sourdough topped with farm-fresh tomato sauce, creamy buffalo mozzarella, and aromatic fresh basil leaves.",
    price: 12.99,
    category: "Pizzas",
    image: "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 20,
    is_available: true,
    rating: 4.8,
    is_veg: true,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "m2",
    name: "Double Truffle Smash Burger",
    description: "Two premium beef smash patties, melted vintage cheddar, caramelized onions, and house truffle aioli on a toasted brioche bun.",
    price: 14.49,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 15,
    is_available: true,
    rating: 4.9,
    is_veg: false,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "m3",
    name: "Spicy Cajun Fries",
    description: "Hand-cut Idaho golden potatoes, tossed in a smoky house seasoning blend, served hot with garlic dipping sauce.",
    price: 4.99,
    category: "Burgers",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 5,
    // low stock alert trigger demo
    is_available: true,
    rating: 4.5,
    is_veg: true,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "m5",
    name: "Signature Iced Matcha Latte",
    description: "Premium ceremonial-grade Uji matcha whisked with organic honey and creamy barista oat milk over ice.",
    price: 5.49,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1515694346937-94d85e41e6f0?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 50,
    is_available: true,
    rating: 4.7,
    is_veg: true,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "m4",
    name: "Vanilla Craft Milkshake",
    description: "Creamy Madagascar bourbon vanilla bean gelato slow-blended with whole milk, topped with cloud-like whipped cream.",
    price: 5.99,
    category: "Drinks",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 12,
    is_available: true,
    rating: 4.6,
    is_veg: true,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  },
  {
    id: "m6",
    name: "Double Fudge Chocolate Brownie",
    description: "Fudgy and highly decadent dark chocolate brownie served with a molten core and dusted with gold cocoa powder.",
    price: 6.99,
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&q=80&w=600",
    stock_quantity: 8,
    is_available: true,
    rating: 4.9,
    is_veg: true,
    created_at: (/* @__PURE__ */ new Date()).toISOString(),
    updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }
];
function readDB() {
  try {
    if (!import_fs.default.existsSync(DB_PATH)) {
      const data = { menu: DEFAULT_MENU, orders: [] };
      import_fs.default.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
      return data;
    }
    const content = import_fs.default.readFileSync(DB_PATH, "utf8");
    return JSON.parse(content);
  } catch (error) {
    console.error("Error reading database file, returning defaults:", error);
    return { menu: DEFAULT_MENU, orders: [] };
  }
}
function writeDB(data) {
  try {
    import_fs.default.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (error) {
    console.error("Error writing to database file:", error);
  }
}
var clients = [];
function broadcastSSE(type, payload) {
  const text = `data: ${JSON.stringify({ type, payload })}

`;
  clients.forEach((c) => {
    try {
      c.res.write(text);
    } catch (e) {
    }
  });
}
async function startServer() {
  const app = (0, import_express.default)();
  app.use(import_express.default.json());
  app.get("/ping", (req, res) => {
    res.status(200).send("OK");
  });
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
      res.sendStatus(200);
      return;
    }
    next();
  });
  app.get("/api/realtime", (req, res) => {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    res.flushHeaders();
    const clientId = Date.now().toString();
    clients.push({ id: clientId, res });
    res.write(`data: ${JSON.stringify({ type: "init", payload: { connected: true, clientId } })}

`);
    const heartbeatInterval = setInterval(() => {
      try {
        res.write(": heartbeat\n\n");
      } catch (e) {
        clearInterval(heartbeatInterval);
      }
    }, 15e3);
    req.on("close", () => {
      clearInterval(heartbeatInterval);
      clients = clients.filter((c) => c.id !== clientId);
    });
  });
  app.get("/api/menu", (req, res) => {
    const db = readDB();
    res.json(db.menu);
  });
  app.post("/api/menu", (req, res) => {
    const { name, description, price, category, image, stock_quantity } = req.body;
    if (!name || isNaN(Number(price)) || isNaN(Number(stock_quantity))) {
      res.status(400).json({ error: "Missing required menu item fields" });
      return;
    }
    const db = readDB();
    const newItem = {
      id: "menu_" + Date.now().toString(),
      name,
      description: description || "",
      price: Number(price),
      category: category || "General",
      image: image || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600",
      stock_quantity: Number(stock_quantity),
      is_available: Number(stock_quantity) > 0,
      rating: 4.5,
      is_veg: true,
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.menu.push(newItem);
    writeDB(db);
    broadcastSSE("menu_updated", db.menu);
    res.status(201).json(newItem);
  });
  app.put("/api/menu/:id", (req, res) => {
    const { id } = req.params;
    const { name, description, price, category, image, stock_quantity, is_available } = req.body;
    const db = readDB();
    const index = db.menu.findIndex((m) => m.id === id);
    if (index === -1) {
      res.status(404).json({ error: "Menu item not found" });
      return;
    }
    const updatedStock = stock_quantity !== void 0 ? Number(stock_quantity) : db.menu[index].stock_quantity;
    const updatedIsAvailable = is_available !== void 0 ? Boolean(is_available) : updatedStock > 0;
    db.menu[index] = {
      ...db.menu[index],
      name: name !== void 0 ? name : db.menu[index].name,
      description: description !== void 0 ? description : db.menu[index].description,
      price: price !== void 0 ? Number(price) : db.menu[index].price,
      category: category !== void 0 ? category : db.menu[index].category,
      image: image !== void 0 ? image : db.menu[index].image,
      stock_quantity: updatedStock,
      is_available: updatedIsAvailable,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeDB(db);
    broadcastSSE("menu_updated", db.menu);
    res.json(db.menu[index]);
  });
  app.delete("/api/menu/:id", (req, res) => {
    const { id } = req.params;
    const db = readDB();
    const index = db.menu.findIndex((m) => m.id === id);
    if (index === -1) {
      res.status(404).json({ error: "Menu item not found" });
      return;
    }
    db.menu.splice(index, 1);
    writeDB(db);
    broadcastSSE("menu_updated", db.menu);
    res.json({ message: "Menu item deleted successfully" });
  });
  app.get("/api/orders", (req, res) => {
    const db = readDB();
    res.json(db.orders);
  });
  app.post("/api/orders", (req, res) => {
    const { customer_name, phone, address, notes, items } = req.body;
    if (!customer_name || !phone || !address || !items || !Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: "Missing required order checkout details" });
      return;
    }
    const db = readDB();
    for (const item of items) {
      const dbItem = db.menu.find((m) => m.id === item.menu_item_id);
      if (!dbItem) {
        res.status(400).json({ error: `Menu item with ID ${item.menu_item_id} no longer exists.` });
        return;
      }
      if (!dbItem.is_available || dbItem.stock_quantity < item.quantity) {
        res.status(400).json({ error: `Not enough stock for ${dbItem.name}. Current stock: ${dbItem.stock_quantity}` });
        return;
      }
    }
    const validatedItems = [];
    let calculatedTotal = 0;
    for (const item of items) {
      const dbItem = db.menu.find((m) => m.id === item.menu_item_id);
      dbItem.stock_quantity = Math.max(0, dbItem.stock_quantity - item.quantity);
      if (dbItem.stock_quantity === 0) {
        dbItem.is_available = false;
      }
      dbItem.updated_at = (/* @__PURE__ */ new Date()).toISOString();
      const subtotal = Number((dbItem.price * item.quantity).toFixed(2));
      calculatedTotal += subtotal;
      validatedItems.push({
        menu_item_id: dbItem.id,
        name: dbItem.name,
        quantity: item.quantity,
        price: dbItem.price,
        subtotal
      });
    }
    const taxAmount = Number((calculatedTotal * 0.08).toFixed(2));
    const finalAmount = Number((calculatedTotal + taxAmount).toFixed(2));
    const newOrder = {
      id: "ord_" + Math.random().toString(36).substr(2, 9).toUpperCase(),
      customer_name,
      phone,
      address,
      notes: notes || "",
      total_amount: finalAmount,
      status: "Pending",
      rejection_reason: null,
      items: validatedItems,
      created_at: (/* @__PURE__ */ new Date()).toISOString(),
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    db.orders.push(newOrder);
    writeDB(db);
    broadcastSSE("order_created", newOrder);
    broadcastSSE("menu_updated", db.menu);
    res.status(201).json(newOrder);
  });
  app.put("/api/orders/:id", (req, res) => {
    const { id } = req.params;
    const { status, rejection_reason } = req.body;
    const validStatuses = ["Pending", "Accepted", "Preparing", "Ready", "Completed", "Rejected"];
    if (status && !validStatuses.includes(status)) {
      res.status(400).json({ error: `Invalid status. Must be one of ${validStatuses.join(", ")}` });
      return;
    }
    const db = readDB();
    const index = db.orders.findIndex((o) => o.id === id);
    if (index === -1) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    const previousStatus = db.orders[index].status;
    if (status === "Rejected" && previousStatus !== "Rejected") {
      for (const item of db.orders[index].items) {
        const dbItem = db.menu.find((m) => m.id === item.menu_item_id);
        if (dbItem) {
          dbItem.stock_quantity += item.quantity;
          dbItem.is_available = true;
          dbItem.updated_at = (/* @__PURE__ */ new Date()).toISOString();
        }
      }
      broadcastSSE("menu_updated", db.menu);
    }
    db.orders[index] = {
      ...db.orders[index],
      status: status || db.orders[index].status,
      rejection_reason: status === "Rejected" ? rejection_reason || "Unable to fulfill order at this time" : null,
      updated_at: (/* @__PURE__ */ new Date()).toISOString()
    };
    writeDB(db);
    broadcastSSE("order_updated", db.orders[index]);
    res.json(db.orders[index]);
  });
  app.post("/api/auth/login", (req, res) => {
    const { username, password } = req.body;
    if (username === "admin" && password === "admin123") {
      res.json({ success: true, token: "secure_admin_session_token_xyz" });
    } else {
      res.status(401).json({ error: "Invalid admin username or password." });
    }
  });
  app.post("/api/auth/send-otp", (req, res) => {
    const { phone } = req.body;
    if (!phone) return res.status(400).json({ error: "Phone number required" });
    res.json({ success: true, message: "OTP sent successfully" });
  });
  app.post("/api/auth/verify-otp", (req, res) => {
    const { phone, otp } = req.body;
    if (otp !== "123456") return res.status(400).json({ error: "Invalid OTP. Use 123456 for testing." });
    res.json({ success: true, token: "customer_session_" + phone });
  });
  let mockAddresses = [];
  app.get("/api/user/addresses", (req, res) => {
    res.json(mockAddresses);
  });
  app.post("/api/user/addresses", (req, res) => {
    const newAddress = { id: Date.now().toString(), ...req.body };
    mockAddresses.push(newAddress);
    res.json(newAddress);
  });
  app.get("/api/config", (req, res) => {
    res.json({
      razorpay_key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_T0XMseGJbBXax8",
      google_maps_key: process.env.GOOGLE_MAPS_KEY || ""
    });
  });
  const razorpay = new import_razorpay.default({
    key_id: process.env.RAZORPAY_KEY_ID || "rzp_test_T0XMseGJbBXax8",
    key_secret: process.env.RAZORPAY_SECRET || "mock_secret"
  });
  app.post("/api/payment/create-order", async (req, res) => {
    const { amount } = req.body;
    try {
      const order = await razorpay.orders.create({
        amount: Math.round(amount * 100),
        // in paise
        currency: "INR",
        receipt: "receipt_" + Date.now()
      });
      res.json(order);
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to create Razorpay order" });
    }
  });
  app.post("/api/payment/verify", (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;
    if (razorpay_order_id && razorpay_payment_id) {
      res.json({ success: true });
    } else {
      res.status(400).json({ error: "Invalid signature" });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(import_path.default.join(distPath, "index.html"));
    });
  }
  const PORT = process.env.PORT || 3e3;
  app.listen(Number(PORT), "0.0.0.0", () => {
    console.log(`Server is running at http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map

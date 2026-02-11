
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");
const session = require("express-session");
const usersFilePath = path.join(__dirname, "users.json");
const ordersFilePath = path.join(__dirname, "orders.json");

allowedOrigins = ['http://localhost:8080'];

const app = express();
const PORT = 4000;

app.use(cors({credentials: true, origin: function (origin, callback) {
    // allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'The CORS policy for this site does not allow access from the specified Origin.';
      console.error(msg, 'Received Origin:', origin);
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },}));
app.use(bodyParser.json());


app.use(session({
  secret: "Param_1602", // use a strong secret in production
  resave: false,
  saveUninitialized: false,
  cookie: { secure: false } // for HTTPS set to true
}));


// Load users from file
function loadUsers() {
  try {
    if (fs.existsSync(usersFilePath)) {
      const data = fs.readFileSync(usersFilePath, "utf8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Failed to read users.json:", e);
  }
  return [];
}

// Save users to file
function saveUsers(users) {
  try {
    fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
  } catch (e) {
    console.error("Failed to write users.json:", e);
  }
}

let users = loadUsers();

// Register new user
app.post("/api/register", (req, res) => {
  const { username, password, email, firstName, lastName, contactNo } = req.body;

  if (users.find((u) => u.username === username)) {
    return res.status(400).json({ error: "Username already exists" });
  }

  const newUser = { username, password, email, firstName, lastName, contactNo };
  users.push(newUser);
  saveUsers(users);

  res.json({ message: "User registered successfully" });
});

// Login user
app.post("/api/login", (req, res) => {
  const { username, password } = req.body;
  const users = loadUsers();
  const user = users.find(
    u => (u.username === username || u.email === username) && u.password === password
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid username or password" });
  }

  req.session.user = { username: user.username, firstname: user.firstName, lastname: user.lastName , email: user.email };
  res.json({ message: "Login successful", user });
});

//session check endpoint
app.get("/api/session", (req, res) => {

  if (req.session.user) {
    res.json({ loggedIn: true,user: req.session.user });
  } else {
    res.json({ loggedIn: false , user: null });
  }
});

// Logout endpoint to destroy session
app.post("/api/logout", (req, res) => {
  req.session.destroy(err => {
    if (err) {
      return res.status(500).json({ message: "Logout failed" });
    }
    res.clearCookie("connect.sid");
    res.json({ message: "Logout successful" });
  });
});

app.get("/api/cart", (req, res) => {
  const cart = req.session.cart || [];
  res.json({ cartItems: cart });
});

app.post("/api/cart", (req, res) => {
  
  const { cartItems } = req.body;

  if (!Array.isArray(cartItems)) {
    return res.status(400).json({ error: "Invalid cart format" });
  }

  
  req.session.cart = cartItems;
  
  req.session.save(err => {
    if (err) {
      console.error("Error saving session cart:", err);
      return res.status(500).json({ message: "Failed to save cart" });
    }
    res.json({ message: "Cart saved successfully" });
  });
});

//checkout 
const findUserBySession = (req, res, next) => {
  
    if (!req.session.user || !req.session.user.username) {
        return res.status(401).json({ error: "Unauthorized. Please log in." });
    }
    
    const users = loadUsers();
    const user = users.find(u => u.username === req.session.user.username);
    
    if (!user) {
        return res.status(401).json({ error: "User session valid but user not found in database." });
    }
    
    req.fullUser = user;     
    req.allUsers = users;    
    next();
};

app.get("/api/address", findUserBySession, (req, res) => {
    // Returns the addresses array from the user's data in users.json
    const addresses = req.fullUser.addresses || [];
    res.json({ addresses });
});

app.post("/api/address", findUserBySession, (req, res) => {
    const { line1, city, state, zip } = req.body;
    const user = req.fullUser;
    const allUsers = req.allUsers;

    if (!line1 || !city || !state || !zip) {
        return res.status(400).json({ error: "All address fields are required." });
    }
    
    if ((user.addresses || []).length >= 3) {
        return res.status(400).json({ error: "You can only save up to 3 addresses." });
    }

    const newAddress = {
        id: Date.now().toString(), // Unique ID
        line1, city, state, zip,
    };

    const userIndex = allUsers.findIndex(u => u.username === user.username);
    if (userIndex !== -1) {
        if (!allUsers[userIndex].addresses) {
            allUsers[userIndex].addresses = [];
        }
        allUsers[userIndex].addresses.push(newAddress);

        saveUsers(allUsers);

        return res.status(201).json({ 
            message: "Address added successfully",
            address: newAddress
        });
    }

    return res.status(500).json({ error: "Could not locate user in database." });
});


//orders 
function loadOrders() {
  try {
    if (fs.existsSync(ordersFilePath)) {
      const data = fs.readFileSync(ordersFilePath, "utf8");
      
      if (data.trim() === "") return []; 

      
      return JSON.parse(data);
    }
   
    return []; 
  } catch (error) {
    console.error("Error loading orders.json:", error);
    
    return []; 
  }
}

function saveOrders(orders) {
  try {
    fs.writeFileSync(ordersFilePath, JSON.stringify(orders, null, 2), "utf8");
  } catch (error) {
    console.error("Error saving orders.json:", error);
  }
}


app.post("/api/orders", (req, res) => {
    const newOrder = req.body;
    
    if (!newOrder.orderId || !newOrder.username || !newOrder.total) {
        return res.status(400).json({ error: "Missing required order data." });
    }

    try {
        const orders = loadOrders();
        
        orders.push(newOrder);

        saveOrders(orders);
        
        res.status(201).json({ message: "Order recorded successfully." });
    } catch (error) {
        console.error("Error writing order to orders.json:", error);
        res.status(500).json({ error: "Failed to record order on server." });
    }
});

app.get("/api/orders", (req, res) => {
    // 1. Check for user session directly
    if (!req.session.user || !req.session.user.username) {
        // Return 401 if user is not logged in
        return res.status(401).json({ error: "Unauthorized. Please log in." });
    }
    
    // 2. Get username from session
    const username = req.session.user.username;
    
    try {
        const allOrders = loadOrders(); // Assuming loadOrders() exists and is working

        // 3. Filter orders
        const userOrders = allOrders
            .filter(order => order.username === username)
            .sort((a, b) => b.orderId.localeCompare(a.orderId)); 
            
        res.json({ orders: userOrders });

    } catch (error) {
        console.error("Error fetching user orders:", error);
        res.status(500).json({ error: "Failed to retrieve order history." });
    }
});


app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});

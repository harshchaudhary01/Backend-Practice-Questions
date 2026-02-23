import express from "express";
import session from "express-session";

const app = express();
app.use(express.json());

app.use(
  session({
    secret: "secret-key",
    resave: false,
    saveUninitialized: true,
  })
);

app.post("/login", (req, res) => {
  const { role } = req.body;

  if (role === "admin") {
    req.session.user = { role: "admin" };
    return res.send("Admin LoggedIn");
  }

  if (role === "client") {
    req.session.user = { role: "client" };
    return res.send("Client LoggedIn");
  }

  res.status(400).send("Invalid Role");
});

function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.status(401).send("Unauthorized. Please login first.");
  }
}

app.get("/dashboard", isAuthenticated, (req, res) => {
  const role = req.session.user.role;

  if (role === "admin") {
    return res.send("Welcome Admin");
  }

  if (role === "client") {
    return res.send("Welcome Client");
  }
});

app.get("/logout", (req, res) => {
  req.session.destroy(() => {
    res.send("Logged out successfully");
  });
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
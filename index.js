const express = require("express");
const passport = require("passport");
const session = require("express-session");
require("dotenv").config();
require("./oauth/google");
const app = express();


app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(
  session({
    secret: "supersecret",
    resave: false,
    saveUninitialized: true,
  }),
);

app.use(passport.initialize());
app.use(passport.session());

const authCheck = (req, res, next) => {
  if (!req.isAuthenticated()) return res.redirect("/");
    next()
}


app.get("/", (req, res) => {
  res.send('<a href="/auth/google">Login with google</a>');
});

app.get(
  "/auth/google",
  passport.authenticate("google", { scope: ["profile", "email"] }),
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", {
    failureRedirect: "/login",
    successRedirect: "/profile",
  }),
);
app.get("/profile", authCheck, (req, res) => {

  res.send(`<div>
    <h1>Welcome, ${req.user?.displayName}</h1>
<img src="${req.user.photos[0].value}" alt="Profile Picture" width="100" height="100">
        `);
});

app.get("/logout", (req, res) => {
    req.logout(() => {
        res.redirect('/')
    })
})

app.listen(3000, () => console.log("listening!"));


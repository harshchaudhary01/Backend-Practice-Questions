import express from "express";
import cookieParser from "cookie-parser";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cookieParser());

app.get("/visit", (req, res) => {

  let visitCount = req.cookies.visitCount;

  if (!visitCount) {
    visitCount = 1;
  } else {
    visitCount = parseInt(visitCount) + 1;
  }

  res.cookie("visitCount", visitCount);

  res.json({
    message: `You have visited this page ${visitCount} times`
  });
});

app.get("/reset", (req, res) => {

  res.clearCookie("visitCount");

  res.json({
    message: "Visit count reset"
  });
});

app.listen(PORT, () => {
  console.log("Server is running on port 3000");
});
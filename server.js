import app from "./src/app.js";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

const PORT = process.env.PORT || 3000;

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV}`);
  console.log(
    `🌐 API Base URL: http://localhost:${PORT}${process.env.API_PREFIX || "/api"}`,
  );
});

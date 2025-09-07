import { createResponse } from "../utils/helpers.js";

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Basic validation
    if (!email || !password) {
      return res
        .status(400)
        .json(createResponse("error", "Email and password are required"));
    }

    // Simulate authentication (replace with real logic)
    if (email === "user@example.com" && password === "password") {
      const token = "demo-token"; // In real app, generate JWT
      const user = { id: 1, email, name: "John Doe" };

      res.json(createResponse("success", "Login successful", { user, token }));
    } else {
      res.status(401).json(createResponse("error", "Invalid credentials"));
    }
  } catch (error) {
    res.status(500).json(createResponse("error", error.message));
  }
};

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    // Basic validation
    if (!name || !email || !password) {
      return res
        .status(400)
        .json(
          createResponse("error", "Name, email, and password are required"),
        );
    }

    // Simulate user creation
    const newUser = { id: Date.now(), name, email };

    res
      .status(201)
      .json(createResponse("success", "User registered successfully", newUser));
  } catch (error) {
    res.status(400).json(createResponse("error", error.message));
  }
};

export const profile = async (req, res) => {
  try {
    // req.user is set by the authenticate middleware
    res.json(
      createResponse("success", "Profile retrieved successfully", req.user),
    );
  } catch (error) {
    res.status(500).json(createResponse("error", error.message));
  }
};

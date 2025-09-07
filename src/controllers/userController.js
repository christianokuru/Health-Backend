import { userService } from "../services/userService.js";
import { createResponse } from "../utils/helpers.js";

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json(createResponse("success", "Users retrieved successfully", users));
  } catch (error) {
    res.status(500).json(createResponse("error", error.message));
  }
};

export const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await userService.getUserById(id);

    if (!user) {
      return res.status(404).json(createResponse("error", "User not found"));
    }

    res.json(createResponse("success", "User retrieved successfully", user));
  } catch (error) {
    res.status(500).json(createResponse("error", error.message));
  }
};

export const createUser = async (req, res) => {
  try {
    const userData = req.body;
    const newUser = await userService.createUser(userData);
    res
      .status(201)
      .json(createResponse("success", "User created successfully", newUser));
  } catch (error) {
    res.status(400).json(createResponse("error", error.message));
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    const updatedUser = await userService.updateUser(id, updateData);

    if (!updatedUser) {
      return res.status(404).json(createResponse("error", "User not found"));
    }

    res.json(
      createResponse("success", "User updated successfully", updatedUser),
    );
  } catch (error) {
    res.status(400).json(createResponse("error", error.message));
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await userService.deleteUser(id);

    if (!deleted) {
      return res.status(404).json(createResponse("error", "User not found"));
    }

    res.json(createResponse("success", "User deleted successfully"));
  } catch (error) {
    res.status(500).json(createResponse("error", error.message));
  }
};

import { User } from "../models/User.js";

export const userService = {
  async getAllUsers() {
    // In a real app, this would query the database
    return User.findAll();
  },

  async getUserById(id) {
    return User.findById(id);
  },

  async createUser(userData) {
    // Validate and create user
    const user = new User(userData);
    return user.save();
  },

  async updateUser(id, updateData) {
    return User.findByIdAndUpdate(id, updateData);
  },

  async deleteUser(id) {
    return User.findByIdAndDelete(id);
  },
};

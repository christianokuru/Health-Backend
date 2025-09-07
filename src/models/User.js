// Simple in-memory user model (replace with database model)
let users = [
  { id: 1, name: "John Doe", email: "john@example.com", role: "user" },
  { id: 2, name: "Jane Smith", email: "jane@example.com", role: "admin" },
];

export class User {
  constructor(data) {
    this.id = data.id || Date.now();
    this.name = data.name;
    this.email = data.email;
    this.role = data.role || "user";
    this.createdAt = data.createdAt || new Date();
  }

  static findAll() {
    return users;
  }

  static findById(id) {
    return users.find((user) => user.id == id);
  }

  static findByIdAndUpdate(id, updateData) {
    const userIndex = users.findIndex((user) => user.id == id);
    if (userIndex === -1) return null;

    users[userIndex] = { ...users[userIndex], ...updateData };
    return users[userIndex];
  }

  static findByIdAndDelete(id) {
    const userIndex = users.findIndex((user) => user.id == id);
    if (userIndex === -1) return null;

    return users.splice(userIndex, 1)[0];
  }

  save() {
    users.push(this);
    return this;
  }
}

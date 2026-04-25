const users = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    role: "admin"
  },
  {
    id: 2,
    name: "Brian Smith",
    email: "brian@example.com",
    role: "user"
  }
];

let nextId = users.length + 1;

function getAllUsers() {
  return users;
}

function getUserById(id) {
  return users.find((user) => user.id === id);
}

function createUser(userData) {
  const newUser = { id: nextId++, ...userData };
  users.push(newUser);
  return newUser;
}

function updateUser(id, userData) {
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return null;
  }

  users[index] = { ...users[index], ...userData, id };
  return users[index];
}

function deleteUser(id) {
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return null;
  }

  const [deletedUser] = users.splice(index, 1);
  return deletedUser;
}

module.exports = {
  createUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser
};

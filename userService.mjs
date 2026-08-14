// userService.mjs

// Named exports
export function getUser(id) {
  return { id, name: 'John Doe' };
}

export function deleteUser(id) {
  console.log(`User ${id} deleted`);
}

export const MAX_USERS = 100;

// Default export (one per module)
export default class UserManager {
  constructor() {
    this.users = [];
  }
  
  addUser(user) {
    this.users.push(user);
  }
}

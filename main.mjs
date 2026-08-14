// main.mjs

// Import named exports
import { getUser, MAX_USERS } from './userService.mjs';

// Import default export
import UserManager from './userService.mjs';

// Import everything as namespace
import * as userService from './userService.mjs';

// Import with alias
import { getUser as fetchUser } from './userService.mjs';

console.log(getUser(1));              // { id: 1, name: 'John Doe' }
console.log(MAX_USERS);               // 100

const manager = new UserManager();
manager.addUser({ id: 2, name: 'Jane' });
          // 15

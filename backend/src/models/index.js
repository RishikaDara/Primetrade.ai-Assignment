const sequelize = require('../config/db');
const User = require('./user');
const Task = require('./task');

async function migrate() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });
    console.log("Database synced!");
    process.exit(0);
  } catch (err) {
    console.error("DB Sync Error:", err);
    process.exit(1);
  }
}

if (require.main === module) migrate();

module.exports = { sequelize, User, Task };

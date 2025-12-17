const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// In-memory storage as fallback
let users = [];
let nextId = 1;

class InMemoryUser {
    constructor(id, name, email, password) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.password = password;
    }
}

class InMemoryUserModel {
    static async findOne(query) {
        if (query.email) {
            return users.find(user => user.email === query.email) || null;
        }
        return null;
    }

    static async save() {
        // Save is not needed for in-memory storage
        return Promise.resolve();
    }

    static create(userData) {
        const newUser = new InMemoryUser(nextId++, userData.name, userData.email, userData.password);
        users.push(newUser);
        return newUser;
    }
}

// Force use of in-memory storage since MongoDB connection is failing
const UserModel = InMemoryUserModel;
console.log('Using in-memory storage for user storage due to MongoDB connection failure');

module.exports = UserModel;
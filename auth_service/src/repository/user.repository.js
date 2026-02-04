import mongoose from "mongoose";
import User from "../models/user.model.js";

class UserRepository {
    constructor(collection) {
        this.collection = collection;
    }
    async findUserById(id) {
        if (!mongoose.Types.ObjectId.isValid(id)) {
            return null;
        }
        return this.collection.findById(id);
    }
    async findUserByEmail(email) {
        return this.collection.findOne({ email: email });
    }

    async createUser(username, email, password) {
        return this.collection.create({ username, email, password });
    }
}

const userRepository = new UserRepository(User);

export default userRepository;


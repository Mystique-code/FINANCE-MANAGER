import mongoose from 'mongoose';
import config from '../config/config.js';

/*
 * Connects to the MongoDB database using Mongoose.
 */
const connectDB = async () => {
    try {
        await mongoose.connect(config.mongoUri);
        console.log(' MongoDB connected successfully.');
    } catch (error) {
        console.error(' MongoDB connection error:', error.message);
        // Exit process with failure
        process.exit(1);
    }
};

export default connectDB;
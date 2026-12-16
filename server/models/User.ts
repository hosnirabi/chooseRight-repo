import mongoose, { Schema, model } from "mongoose";
import { lowercase, trim } from "zod";

const userSchema = new Schema({
    fullName: { type: String, required: true, trim:true },
    email: { type: String, required: true, unique: true, lowercase:true, trim:true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, required: true, enum: ["teacher", "student"]}
}, { timestamps: true });

export const UserModel = model('User', userSchema); 

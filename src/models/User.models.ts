import mongoose, { Schema, Document, models, Model, model } from "mongoose";
import { EMAIL_REGEXR } from "@consts";

export interface MessageType extends Document{
    content: string;
    createdAt: Date;
}

const messageSchema = new Schema<MessageType>({
    content: {
        type: String,
        required: true,
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now(),
    }
});

export interface UserType extends Document{
    username: string;
    email: string;
    password: string;
    messages: MessageType[];
    verify: {
        code: string;
        expiry: Date;
        isVerified: boolean;
    },
    settings: {
        privacy: {
            isAcceptingMessage: boolean;
        },
        prefrences: {
            theme: "light" | "dark";
        }
    }
}

const userSchema = new Schema<UserType>({
    username: {
        type: String,
        required: [true, "Username is required!"],
        unique: true,
        trim: true,
    },
    email: {
        type: String,
        match: [EMAIL_REGEXR, "Email is invalid!"],
        required: [true, "Email is required!"],
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, "Password is required!"],
        trim: true,
    },
    verify: {
        code: {
            type: String,
            required: [true, "Verify code is required"],
        },
        expiry: {
            type: Date,
            required: [true, "Verify code's expiry is required"],
        },
        isVerified: {
            type: Boolean,
            default: false,
        }
    },
    settings: {
        privacy: {
            isAcceptingMessage: {
                type: Boolean,
                default: true,
            },
        },
        prefrences: {
            theme: {
                type: String,
                enum: ["light", "dark"],
            },
        },
    },
    messages: [messageSchema],
});

export const UserModel = models.User as Model<UserType> || model<UserType>("User", userSchema);
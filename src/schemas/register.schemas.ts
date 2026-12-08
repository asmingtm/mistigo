 import { z } from "zod";

export const usernameValidation = (
    z
    .string()
    .min(3, { error: "Username must be more than 3 characters!" })
    .max(21, { error: "Username must be less than 21 characters!" })
    .regex(/^[a-zA-Z0-9_.]+$/, { error: "Username can not contain special characters!" })
);

export const emailValidation = z.email({ error: "Email is invalid!" });

export const passwordValidation = (
    z
    .string()
    .min(8, { error: "Password must be more than 8 characters" })
    .max(32, { error: "Password must be less than 32 characters" })
);

export const registerSchema = z.object({
    username: usernameValidation,
    email: emailValidation,
});
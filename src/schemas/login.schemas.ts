import { z } from "zod";

const loginIdentifierValidation = z.string();
const loginPasswordValidation = z.string();

export const loginSchema = z.object({
    identifier: loginIdentifierValidation,
    password: loginPasswordValidation,
});
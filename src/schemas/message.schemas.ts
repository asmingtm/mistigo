import { z } from "zod";

const contentValidation = (
    z
    .string()
    .min(10, "Message content must be more than 10 characters")
    .max(300, "Message content must be less than 300 characters")
);

export const messsageSchema = z.object({
    content: contentValidation,
});
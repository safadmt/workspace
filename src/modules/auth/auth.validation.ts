import * as z from "zod";
import { PASSWORD_REGEX } from "#helper/regext";

export const register = z.object({
    firstName : z.string({error:"FirstName is required"})
    .trim()
    .min(3, "Minimum charactor atleaset 3")
    .max(30, "Maximum charactors are 20"),
    lastName: z.string().trim().nullable(),
    email: z.email().nullable().default(""),
    username: z.string({error:"Username is required"})
        .trim()
        .min(3, "Minimum characters at least 3")
        .max(20, "Maximum characters are 20"),
    password: z.string({error : "Password is required"})
    .min(8, {error: "Minimulm chartors should be 8"})
    .regex(PASSWORD_REGEX, "Password must be 8-64 characters with uppercase, lowercase, number and special character, and no spaces"),
        
})


export const login = z
    .object({
        username: z
            .string()
            .trim()
            .min(3, "Minimum characters at least 3")
            .max(20, "Maximum characters are 20")
            .optional()
            .nullable(),
        email: z
            .string()
            .trim()
            .email("Invalid email address")
            .optional()
            .nullable(),
        password: z
            .string({ error: "Password is required" })
            .min(8, { error: "Minimum characters should be 8" })
            .regex(
                PASSWORD_REGEX,
                "Password must be 8-64 characters with uppercase, lowercase, number and special character, and no spaces"
            ),
        rememberMe: z.boolean().default(false),
    })
    .superRefine((data, ctx) => {
        const hasUsername = Boolean(data.username && data.username.trim().length > 0);
        const hasEmail = Boolean(data.email && data.email.trim().length > 0);

        if (!hasUsername && !hasEmail) {
            const message = "Either username or email is required";
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message,
                path: ["username"],
            });
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message,
                path: ["email"],
            });
        }
    });




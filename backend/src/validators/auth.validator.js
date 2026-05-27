import { z } from "zod";

const RegisterUserSchema = z.object({
    name: z.string().min(3, "O nome deve conter pelo menos 3 caracteres"),
    email: z.string().email("Email inválido"),
    password: z.string().min(8, "A senha deve conter pelo menos 8 caracteres")
});

const LoginUserSchema = z.object({
    email: z.string().email("Email inválido"),
    password: z.string().min(8, "A senha deve conter pelo menos 8 caracteres")
});

export { RegisterUserSchema, LoginUserSchema };
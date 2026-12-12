import { z } from "zod";

export const loginSchema = z.object({
  login: z.string().trim().min(1, "Informe o login.").max(120, "Login muito longo."),
  password: z.string().min(1, "Informe a senha.").max(256, "Senha muito longa."),
});

export type LoginFields = z.infer<typeof loginSchema>;
export type LoginErrors = Partial<Record<keyof LoginFields, string[]>>;

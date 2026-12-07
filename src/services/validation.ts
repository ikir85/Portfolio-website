import { z } from "zod";

// zod 4 : un seul message d'erreur de type (champ absent ou valeur invalide)
const error = (issue: { input: unknown }) =>
  issue.input === undefined ? "Ce champ est requis" : "Valeur saisie invalide";

export const datasetSchema = z.object({
  name: z
    .string({ error })
    .min(1, "requis")
    .min(3, "Valeur trop courte"),
  email: z
    .string({ error })
    .email("Renseignez une adresse mail valide")
    .min(1, "Valeur trop courte"),
  object: z
    .string({ error })
    .max(100)
    .min(1, "Valeur trop courte"),
  message: z
    .string({ error })
    .max(170)
    .min(1, "Valeur trop courte"),
});

export type DatasetSchema = z.infer<typeof datasetSchema>;
export type FormErrors = Partial<Record<keyof DatasetSchema, string>>;

import { services } from "@/data/services";

export type Field = "name" | "email" | "service" | "message";
export type FieldErrors = Partial<Record<Field, string>>;

export type ContactInput = {
  name: string;
  email: string;
  service: string;
  message: string;
  website: string;
  id: string;
};

export const emptyFields = { name: "", email: "", service: "", message: "" };

export function validateContact(input: ContactInput): FieldErrors {
  const errors: FieldErrors = {};
  if (input.name.length < 2 || input.name.length > 100 || /[\r\n]/.test(input.name)) errors.name = "Enter a name between 2 and 100 characters.";
  if (input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) errors.email = "Enter an email address where I can reply.";
  if (input.service && !services.some(({ slug }) => slug === input.service)) errors.service = "Select a service from the list.";
  if (input.message.length < 20 || input.message.length > 3000) errors.message = "Enter between 20 and 3,000 characters.";
  return errors;
}

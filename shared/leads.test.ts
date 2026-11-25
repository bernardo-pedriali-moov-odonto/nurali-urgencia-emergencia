import assert from "node:assert/strict";
import test from "node:test";
import { createLeadRequestSchema } from "./schema";

const validLead = {
  name: "Paciente de teste",
  whatsapp: "(11) 99999-0000",
  treatment: "Dor de dente",
  urgency: "urgent",
  origin_section: "contact",
};

test("accepts an express emergency request with masked WhatsApp", () => {
  const lead = createLeadRequestSchema.parse(validLead);
  assert.equal(lead.urgency, "urgent");
  assert.equal(lead.whatsapp, "(11) 99999-0000");
});

test("also accepts a request for the next few days", () => {
  const lead = createLeadRequestSchema.parse({
    ...validLead,
    urgency: "routine",
  });
  assert.equal(lead.urgency, "routine");
});

test("trims patient input before persistence", () => {
  const lead = createLeadRequestSchema.parse({
    ...validLead,
    name: "  Paciente de teste  ",
    treatment: "  Dor de dente  ",
  });
  assert.equal(lead.name, "Paciente de teste");
  assert.equal(lead.treatment, "Dor de dente");
});

test("rejects missing required express form fields", () => {
  for (const field of ["name", "whatsapp", "treatment", "origin_section"]) {
    assert.equal(
      createLeadRequestSchema.safeParse({ ...validLead, [field]: "" }).success,
      false,
      `The ${field} field must be required`,
    );
  }
});

test("rejects invalid timing and text in a WhatsApp number", () => {
  assert.equal(
    createLeadRequestSchema.safeParse({ ...validLead, urgency: "today" }).success,
    false,
  );
  assert.equal(
    createLeadRequestSchema.safeParse({
      ...validLead,
      whatsapp: "not-a-phone-number",
    }).success,
    false,
  );
});

test("rejects excessively long patient input", () => {
  assert.equal(
    createLeadRequestSchema.safeParse({
      ...validLead,
      name: "x".repeat(121),
    }).success,
    false,
  );
});

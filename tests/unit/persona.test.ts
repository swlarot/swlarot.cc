import { test, expect } from "bun:test";
import { personaJsonLd } from "../../lib/persona";
import { REDES } from "../../lib/redes";

test("ProfilePage con Person: nombre, alias y perfiles enlazados", () => {
  const j = personaJsonLd("en");
  expect(j["@type"]).toBe("ProfilePage");
  expect(j.url).toBe("https://swlarot.cc/");
  expect(j.mainEntity.name).toBe("José González");
  expect(j.mainEntity.alternateName).toEqual(["José Luis González Montenegro", "swlarot"]);
  expect(j.mainEntity.sameAs).toEqual([...REDES.map((r) => r.href), "https://vorluno.dev"]);
});

test("en español: URL y cargo en español", () => {
  const j = personaJsonLd("es");
  expect(j.url).toBe("https://swlarot.cc/es");
  expect(j.mainEntity.jobTitle).toBe("Fundador e ingeniero principal");
});

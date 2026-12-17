import { describe, expect, it } from "vitest";
import { validateRequest, FORMAT_VALUES } from "../src/lib/validation";

// A fixed server "today" makes the date rule fully testable.
const TODAY = "2026-12-17";

// The good request from docs/specs/02-design.md, Reference B.
function goodRequest() {
  return {
    requester_name: "Aisyah Rahman",
    requester_email: "aisyah@example.com",
    organisation: "Bright Future School",
    preferred_topic: "Phishing and email scams",
    format: "In person",
    preferred_date: "2026-12-20",
    attendees: "25",
    notes: "Room with a projector, please.",
  };
}

function check(overrides: Record<string, string>) {
  return validateRequest({ ...goodRequest(), ...overrides }, TODAY);
}

describe("validateRequest", () => {
  it("accepts the Reference B demo request", () => {
    const { errors } = validateRequest(goodRequest(), TODAY);
    expect(errors).toEqual({});
  });

  it("accepts today as the preferred date", () => {
    expect(check({ preferred_date: TODAY }).errors.preferred_date).toBeUndefined();
  });

  it("allows empty notes", () => {
    expect(check({ notes: "" }).errors).toEqual({});
  });

  describe("rule 1: required fields", () => {
    const requiredFields = [
      "requester_name",
      "requester_email",
      "organisation",
      "preferred_topic",
      "format",
      "preferred_date",
      "attendees",
    ] as const;

    for (const field of requiredFields) {
      it(`rejects an empty ${field}`, () => {
        expect(check({ [field]: "" }).errors[field]).toBeTruthy();
      });

      it(`rejects a whitespace-only ${field}`, () => {
        expect(check({ [field]: "   " }).errors[field]).toBeTruthy();
      });
    }

    it("reports several missing fields at once", () => {
      const { errors } = validateRequest({}, TODAY);
      expect(Object.keys(errors)).toHaveLength(7);
    });
  });

  describe("rule 2: email shape", () => {
    for (const bad of ["abc", "abc@", "@example.com", "a b@example.com", "a@b"]) {
      it(`rejects "${bad}"`, () => {
        expect(check({ requester_email: bad }).errors.requester_email).toBeTruthy();
      });
    }

    for (const good of ["aisyah@example.com", "a.b+c@mail.school.edu.my"]) {
      it(`accepts "${good}"`, () => {
        expect(check({ requester_email: good }).errors.requester_email).toBeUndefined();
      });
    }
  });

  describe("rule 3: preferred date is today or later", () => {
    it("rejects yesterday", () => {
      expect(check({ preferred_date: "2026-12-16" }).errors.preferred_date).toBe(
        "The date must be today or later.",
      );
    });

    it("accepts tomorrow", () => {
      expect(check({ preferred_date: "2026-12-18" }).errors.preferred_date).toBeUndefined();
    });

    for (const bad of ["17/12/2026", "2026-13-01", "2026-02-30", "not-a-date", "2027-1-2"]) {
      it(`rejects the malformed date "${bad}"`, () => {
        expect(check({ preferred_date: bad }).errors.preferred_date).toBeTruthy();
      });
    }
  });

  describe("rule 4: attendees is a whole number from 1 to 200", () => {
    for (const bad of ["0", "201", "2.5", "abc", "-5", "1000"]) {
      it(`rejects "${bad}"`, () => {
        expect(check({ attendees: bad }).errors.attendees).toBeTruthy();
      });
    }

    for (const good of ["1", "200", "25"]) {
      it(`accepts "${good}"`, () => {
        expect(check({ attendees: good }).errors.attendees).toBeUndefined();
      });
    }
  });

  describe("rule 5: format is In person or Online", () => {
    it("accepts both fixed values", () => {
      for (const format of FORMAT_VALUES) {
        expect(check({ format }).errors.format).toBeUndefined();
      }
    });

    for (const bad of ["Pizza", "in person", "ONLINE", "In-Person", "hybrid"]) {
      it(`rejects "${bad}"`, () => {
        expect(check({ format: bad }).errors.format).toBeTruthy();
      });
    }
  });
});

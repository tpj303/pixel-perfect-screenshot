import { describe, expect, it } from "vitest";
import { signupOptions, accountPresentation, filterBarbers } from "@/lib/barberly";
describe("Barberly account rules", () => {
  it("passes Customer as customer metadata with the signup origin", () => {
    expect(signupOptions("customer", "https://example.com")).toEqual({
      data: { role: "customer" },
      emailRedirectTo: "https://example.com",
    });
  });
  it("passes Barber as shop metadata", () => {
    expect(signupOptions("shop", "https://example.com").data.role).toBe("shop");
  });
  it("only shop accounts show a barber badge and dashboard message", () => {
    expect(accountPresentation("shop").barber).toBe(true);
    expect(accountPresentation("shop").message).toBe(
      "Your barber dashboard is coming soon — profile, services & schedule arrive in the next milestone.",
    );
  });
  it("customer and missing roles show the customer message without badge", () => {
    for (const role of ["customer", undefined, "admin"]) {
      expect(accountPresentation(role).barber).toBe(false);
      expect(accountPresentation(role).message).toBe(
        "Barbers near you are coming soon — browse & booking arrive in the next milestone.",
      );
    }
  });
  it("filters featured barbers by their offered service", () => {
    expect(filterBarbers("", "Beard").map((b) => b.name)).toEqual(["Alex Morgan", "James Carter"]);
  });
  it("combines text search with service filter", () => {
    expect(filterBarbers("sophie", "Color").map((b) => b.name)).toEqual(["Sophie Ellis"]);
    expect(filterBarbers("sophie", "Beard")).toEqual([]);
  });
});

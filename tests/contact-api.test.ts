import { describe, it, expect } from "vitest";
import { processContactInquiry } from "../src/lib/contact";

describe("Contact API Handler (/api/contact)", () => {
  it("should accept valid submissions and route to jithinkjacob@live.it", async () => {
    const response = await processContactInquiry({
      name: "Elena Rossi",
      email: "elena@enterprise.com",
      subject: "Executive AI Advisory Inquiry",
      message: "We would like to discuss strategic advisory for our enterprise AI transformation roadmap.",
    });

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.recipient).toBe("jithinkjacob@live.it");
  });

  it("should reject invalid submissions missing required fields or invalid email", async () => {
    const response = await processContactInquiry({
      name: "Elena Rossi",
      email: "not-an-email",
      message: "Valid length message here for testing.",
    });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });
});

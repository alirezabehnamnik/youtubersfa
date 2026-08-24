import { describe, it, expect, beforeAll } from "vitest";
import { encryptSecret, decryptSecret } from "./crypto";

beforeAll(() => {
  process.env.CHANNEL_LINK_ENCRYPTION_KEY =
    "0".repeat(64); // 32-byte hex key, test-only
});

describe("encryptSecret / decryptSecret", () => {
  it("round-trips a plaintext value", () => {
    const plain = "ya29.a0AfH6SMB_example_access_token";
    const encrypted = encryptSecret(plain);
    expect(decryptSecret(encrypted)).toBe(plain);
  });

  it("produces different ciphertext for the same plaintext each time (random IV)", () => {
    const a = encryptSecret("same-value");
    const b = encryptSecret("same-value");
    expect(a).not.toBe(b);
  });

  it("throws when the auth tag has been tampered with", () => {
    const encrypted = encryptSecret("secret");
    const [iv, authTag, data] = encrypted.split(":");
    const tampered = `${iv}:${"0".repeat(authTag!.length)}:${data}`;
    expect(() => decryptSecret(tampered)).toThrow();
  });

  it("throws on a malformed payload", () => {
    expect(() => decryptSecret("not-a-valid-payload")).toThrow();
  });
});

// Raw REST client for Zarinpal's Payment API v4 — no npm wrapper, per the
// project's payments design (see memory/architecture.md). Amount is in
// Toman throughout, matching Zarinpal v4.

function isSandbox() {
  return process.env.ZARINPAL_SANDBOX !== "false";
}

function apiBase() {
  return isSandbox()
    ? "https://sandbox.zarinpal.com/pg/v4/payment"
    : "https://api.zarinpal.com/pg/v4/payment";
}

function gatewayBase() {
  return isSandbox() ? "https://sandbox.zarinpal.com/pg" : "https://www.zarinpal.com/pg";
}

type ZarinpalRequestResponse = {
  data: { code: number; message: string; authority: string } | Record<string, never>;
  errors: { code: number; message: string } | unknown[];
};

type ZarinpalVerifyResponse = {
  data:
    | { code: number; message: string; ref_id: number; card_pan?: string }
    | Record<string, never>;
  errors: { code: number; message: string } | unknown[];
};

export class ZarinpalError extends Error {}

export async function requestZarinpalPayment(input: {
  amountToman: number;
  description: string;
  callbackUrl: string;
  mobile?: string;
  email?: string;
}) {
  const merchantId = process.env.ZARINPAL_MERCHANT_ID;
  if (!merchantId) {
    throw new ZarinpalError("ZARINPAL_MERCHANT_ID is not configured");
  }

  const response = await fetch(`${apiBase()}/request.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      merchant_id: merchantId,
      amount: input.amountToman,
      description: input.description,
      callback_url: input.callbackUrl,
      metadata: { mobile: input.mobile, email: input.email },
    }),
  });

  const body = (await response.json()) as ZarinpalRequestResponse;
  if (!("authority" in body.data) || body.data.code !== 100) {
    throw new ZarinpalError(
      `Zarinpal payment request failed: ${JSON.stringify(body.errors)}`,
    );
  }

  return {
    authority: body.data.authority,
    redirectUrl: `${gatewayBase()}/StartPay/${body.data.authority}`,
  };
}

export async function verifyZarinpalPayment(input: {
  authority: string;
  amountToman: number;
}) {
  const merchantId = process.env.ZARINPAL_MERCHANT_ID;
  if (!merchantId) {
    throw new ZarinpalError("ZARINPAL_MERCHANT_ID is not configured");
  }

  const response = await fetch(`${apiBase()}/verify.json`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      merchant_id: merchantId,
      amount: input.amountToman,
      authority: input.authority,
    }),
  });

  const body = (await response.json()) as ZarinpalVerifyResponse;
  // 100 = verified now, 101 = already verified (idempotent replay) — both
  // count as success.
  if (!("code" in body.data) || (body.data.code !== 100 && body.data.code !== 101)) {
    return { verified: false as const };
  }

  return {
    verified: true as const,
    refId: String((body.data as { ref_id: number }).ref_id),
  };
}

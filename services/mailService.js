import Brevo from "@getbrevo/brevo";

export async function send2FACode(env, email, code) {
  const apiKey = env.BREVO_API_KEY;
  const sender = env.EMAIL_USER_BREVO;

  if (!apiKey || !sender) {
    throw new Error("BREVO_API_KEY ou EMAIL_USER ausente no ambiente do Worker");
  }

  const client = new Brevo.TransactionalEmailsApi();
  client.setApiKey(Brevo.TransactionalEmailsApiApiKeys.apiKey, apiKey);

  try {
    await client.sendTransacEmail({
      sender: { email: sender },
      to: [{ email }],
      subject: `${code} - Seu código de verificação do Crachá Online`,
      htmlContent: `...seu HTML atual...`,
    });
  } catch (err) {
    // Mostra o motivo real em vez de só o stack
    console.error("❌ Erro Brevo:", {
      status: err?.response?.status,
      body: err?.response?.data ?? err?.body,
      message: err?.message,
    });
    throw err;
  }
}

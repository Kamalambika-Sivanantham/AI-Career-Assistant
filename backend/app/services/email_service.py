import logging
from email.message import EmailMessage

import aiosmtplib

from app.core.config import settings

logger = logging.getLogger("app.email")


async def send_email(to_email: str, subject: str, html_body: str) -> None:
    """Send an HTML email via SMTP. If SMTP is not configured (dev environment),
    logs the email content instead of failing, so the flow stays fully testable
    without real credentials."""

    if not settings.SMTP_USERNAME or not settings.SMTP_PASSWORD:
        logger.warning(
            "SMTP not configured — printing email instead of sending.\nTo: %s\nSubject: %s\nBody: %s",
            to_email,
            subject,
            html_body,
        )
        return

    message = EmailMessage()
    message["From"] = f"{settings.SMTP_FROM_NAME} <{settings.SMTP_FROM_EMAIL}>"
    message["To"] = to_email
    message["Subject"] = subject
    message.set_content("This email requires an HTML-capable client.")
    message.add_alternative(html_body, subtype="html")

    await aiosmtplib.send(
        message,
        hostname=settings.SMTP_HOST,
        port=settings.SMTP_PORT,
        username=settings.SMTP_USERNAME,
        password=settings.SMTP_PASSWORD,
        start_tls=True,
    )


async def send_password_reset_email(to_email: str, full_name: str, reset_link: str) -> None:
    subject = "Reset your AI Career Assistant password"
    html_body = f"""
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: auto; padding: 24px;">
      <h2 style="color: #5B4FE9;">Reset your password</h2>
      <p>Hi {full_name},</p>
      <p>We received a request to reset your password. Click the button below to choose a new one.
      This link expires in {settings.RESET_TOKEN_EXPIRE_MINUTES} minutes.</p>
      <p style="margin: 32px 0;">
        <a href="{reset_link}" style="background:#5B4FE9;color:#fff;padding:12px 24px;
        border-radius:8px;text-decoration:none;font-weight:600;">Reset Password</a>
      </p>
      <p>If you didn't request this, you can safely ignore this email.</p>
      <p style="color:#9296A6;font-size:12px;">AI Career Assistant</p>
    </div>
    """
    await send_email(to_email, subject, html_body)

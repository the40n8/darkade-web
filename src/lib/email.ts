import { Resend } from "resend";
import { RESEND_API_KEY, EMAIL_FROM, EMAILS_TO_CONSOLE } from "$env/static/private";

const emailsToConsole = EMAILS_TO_CONSOLE === "true";

let resend: Resend | null = null;
function getResend() {
    if (!resend) resend = new Resend(RESEND_API_KEY);
    return resend;
}

type SendEmailInput = {
    to: string;
    subject: string;
    text: string;
    html?: string;
};

export function sendEmail({ to, subject, text, html }: SendEmailInput) {
    if (emailsToConsole) {
        console.log(`
To: ${to}
Subject: ${subject}
Text: ${text}
HTML: ${html}
            `)
    } else {
        return getResend().emails.send({
            from: EMAIL_FROM,
            to,
            subject,
            text,
            html
        });
    }
}

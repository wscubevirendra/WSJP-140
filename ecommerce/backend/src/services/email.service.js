import transporter from "../config/mail.config.js";
import { emailTemplates } from "../utils/email.templates.js";

export const sendEmail = async ({
    to,
    type,
    data,
}) => {
    try {
        const template = emailTemplates[type];
        //otp()

        if (!template) {
            throw new Error("Invalid email type");
        }

        const { subject, html } = template(data);

        const response = await transporter.sendMail({
            from: `"My Store" <${process.env.EMAIL_USER}>`,
            to,
            subject,
            html,
        });

        return {
            success: true,
            messageId: response.messageId,
        };

    } catch (error) {
        console.error("Email Error:", error);

        throw new Error("Failed to send email");
    }
};
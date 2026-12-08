export const emailTemplates = {
    otp: ({ otp }) => ({
        subject: "Verify Your Email Address",
        html: `
            <div style="font-family: Arial; padding: 20px;">
                <h2>Email Verification</h2>
                <p>Use the OTP below to verify your email address.</p>

                <h1 style="
                    letter-spacing: 8px;
                    color: #2563eb;
                ">${otp}</h1>

                <p>This OTP is valid for 5 minutes.</p>
                <p>If you didn't request this, ignore this email.</p>
            </div>
        `,
    }),

    order: ({ orderId, amount }) => ({
        subject: `Order Confirmation - ${orderId}`,
        html: `
            <h2>Order Confirmed!</h2>
            <p>Your order has been successfully placed.</p>
            <p>Order ID: ${orderId}</p>
            <p>Total Amount: ₹${amount}</p>
        `,
    }),

    welcome: ({ name }) => ({
        subject: "Welcome to Our Platform!",
        html: `
            <h2>Welcome ${name}!</h2>
            <p>Thank you for joining us.</p>
        `,
    }),
};
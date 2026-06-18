import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Name, email, and message are required fields.' },
        { status: 400 }
      );
    }

    if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
      return NextResponse.json(
        { error: 'Email configuration is missing on the server.' },
        { status: 500 }
      );
    }

    // Create a Nodemailer transporter for Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // Email content construction (Clean, modern responsive design matching the portfolio theme)
    const mailOptions = {
      from: `"${name} (via Portfolio)" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Send to yourself
      replyTo: email, // Reply directly to the sender
      subject: `✉️ New Message from Portfolio: ${name}`,
      text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #e2e8f0; border-radius: 16px; background-color: #ffffff; color: #1a202c;">
          <div style="background: linear-gradient(135deg, #6E5BFF 0%, #22D3EE 100%); padding: 24px; border-radius: 12px 12px 0 0; text-align: center;">
            <h2 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: -0.5px;">Portfolio Contact Message</h2>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #718096; width: 80px; font-size: 14px; text-transform: uppercase;">Sender:</td>
                <td style="padding: 8px 0; font-weight: 600; color: #1a202c; font-size: 15px;">${name}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; font-weight: bold; color: #718096; width: 80px; font-size: 14px; text-transform: uppercase;">Email:</td>
                <td style="padding: 8px 0; font-size: 15px;"><a href="mailto:${email}" style="color: #6E5BFF; text-decoration: none; font-weight: 600;">${email}</a></td>
              </tr>
            </table>
            
            <div style="border-top: 1px solid #e2e8f0; padding-top: 20px;">
              <h3 style="margin: 0 0 10px 0; color: #4a5568; font-size: 14px; text-transform: uppercase; letter-spacing: 0.5px;">Message:</h3>
              <p style="margin: 0; line-height: 1.6; font-size: 15px; color: #2d3748; white-space: pre-wrap; background-color: #f7fafc; padding: 16px; border-radius: 8px; border-left: 4px solid #6E5BFF;">${message}</p>
            </div>
          </div>
          <div style="padding: 16px 24px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #a0aec0; background-color: #f7fafc; border-radius: 0 0 12px 12px;">
            This email was sent directly from the contact form on your portfolio website.
          </div>
        </div>
      `,
    };

    // Send the email
    await transporter.sendMail(mailOptions);
    console.log(`Nodemailer sent contact email from ${name} (${email}) successfully.`);

    return NextResponse.json({ success: true, message: 'Message sent successfully.' });
  } catch (error: any) {
    console.error('Nodemailer error sending message:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to dispatch email.' },
      { status: 500 }
    );
  }
}

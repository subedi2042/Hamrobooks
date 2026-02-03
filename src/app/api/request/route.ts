import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { name, bookTitle, publication, message } = body;

        // Validation
        if (!name && !bookTitle && !publication && !message) {
            return NextResponse.json(
                { message: 'At least one field is required' },
                { status: 400 }
            );
        }

        // Configure Transporter (You need to set these env vars)
        // For Gmail, use App Password: https://support.google.com/accounts/answer/185833
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        const mailOptions = {
            from: process.env.EMAIL_USER, // Sender address
            to: 'subedi2042@gmail.com', // List of receivers (The User's Inbox)
            subject: `New Book Request from ${name || 'Anonymous'}`,
            text: `
                New Book Request:
                
                Name: ${name || 'N/A'}
                Book Title: ${bookTitle || 'N/A'}
                Publication: ${publication || 'N/A'}
                
                Message:
                ${message || 'N/A'}
            `,
            html: `
                <h2>New Book Request</h2>
                <p><strong>Name:</strong> ${name || 'N/A'}</p>
                <p><strong>Book Title:</strong> ${bookTitle || 'N/A'}</p>
                <p><strong>Publication:</strong> ${publication || 'N/A'}</p>
                <p><strong>Message:</strong></p>
                <blockquote style="background: #f9f9f9; padding: 10px; border-left: 4px solid #ccc;">
                    ${message ? message.replace(/\n/g, '<br>') : 'N/A'}
                </blockquote>
            `,
        };

        // If credentials are not set, we simulate success for dev purposes
        // but warn in console.
        if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
            console.warn('WARNING: EMAIL_USER or EMAIL_PASS not set. Email not sent.');
            // In a real scenario, you might want to return 500, but for 'demo' ease:
            return NextResponse.json({
                message: 'Email configuration missing, but request processed locally.',
                simulated: true
            }, { status: 200 });
        }

        await transporter.sendMail(mailOptions);

        return NextResponse.json({ message: 'Request sent successfully' }, { status: 200 });

    } catch (error) {
        console.error('Failed to send email:', error);
        return NextResponse.json(
            { message: 'Failed to send request.' },
            { status: 500 }
        );
    }
}

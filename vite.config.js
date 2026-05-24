import { defineConfig } from 'vite';
import nodemailer from 'nodemailer';

export default defineConfig({
  server: {
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url === '/api/send-email' && req.method === 'POST') {
          let body = '';
          req.on('data', chunk => {
            body += chunk.toString();
          });
          req.on('end', async () => {
            try {
              const { email, subject, message, shareUrl } = JSON.parse(body);

              // 1. Create a test Ethereal account if no custom SMTP is provided
              // Ethereal is perfect for instant, zero-config testing!
              const testAccount = await nodemailer.createTestAccount();

              const transporter = nodemailer.createTransport({
                host: testAccount.smtp.host,
                port: testAccount.smtp.port,
                secure: testAccount.smtp.secure,
                auth: {
                  user: testAccount.user,
                  pass: testAccount.pass,
                },
              });

              const mailOptions = {
                from: '"PresenTato Design Partner" <partner@presentato.io>',
                to: email,
                subject: subject || "🌌 Beautiful Slide Presentation Designed for You",
                text: `${message}\n\nExplore Live Presentation: ${shareUrl}`,
                html: `
                  <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #2F313D; max-width: 600px; margin: 0 auto; border: 1px solid #E4E4E6; border-radius: 8px; padding: 24px;">
                    <h2 style="color: #7A00FF; border-bottom: 2px solid #7A00FF; padding-bottom: 12px; margin-top: 0;">🌌 PresenTato Slide Invite</h2>
                    <p>Hi design partner,</p>
                    <p>${message.replace(/\n/g, '<br>')}</p>
                    
                    <div style="text-align: center; margin: 30px 0;">
                      <a href="${shareUrl}" style="background: #7A00FF; color: #FFF; padding: 12px 24px; border-radius: 6px; text-decoration: none; font-weight: bold; display: inline-block;">Explore Live Presentation Player</a>
                    </div>
                    
                    <p style="font-size: 11px; color: #999; margin: 0;">Sent automatically via PresenTato Web Application — Premium presentation & poster sharing.</p>
                  </div>
                `
              };

              const info = await transporter.sendMail(mailOptions);
              const previewUrl = nodemailer.getTestMessageUrl(info);

              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ 
                success: true, 
                message: "Email sent successfully (via Ethereal sandbox)!",
                previewUrl: previewUrl 
              }));
            } catch (err) {
              console.error("Vite server email error", err);
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({ success: false, error: err.message }));
            }
          });
        } else {
          next();
        }
      });
    }
  }
});

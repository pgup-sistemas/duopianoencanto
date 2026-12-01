import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(req: NextRequest) {
  try {
    const { nome, email, telefone, mensagem, evento } = await req.json();

    if (!nome || !email || !mensagem) {
      return NextResponse.json({ erro: 'Campos obrigatórios faltando.' }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    await transporter.sendMail({
      from: `"Site Duo PianoEncanto" <${process.env.GMAIL_USER}>`,
      to: process.env.GMAIL_USER,
      replyTo: email,
      subject: `Novo contato: ${nome} — ${evento || 'Evento não informado'}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; color: #1a1a1a;">
          <div style="background: #090909; padding: 32px; text-align: center;">
            <h1 style="color: #C6A15B; font-size: 22px; font-weight: 300; letter-spacing: 0.1em; margin: 0;">
              Duo PianoEncanto
            </h1>
            <p style="color: #B8B0A2; font-size: 11px; letter-spacing: 0.3em; text-transform: uppercase; margin: 8px 0 0;">
              Novo contato recebido
            </p>
          </div>
          <div style="padding: 32px; border: 1px solid #e8e0d4; border-top: none;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; color: #666; font-size: 13px; width: 120px;">Nome</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; font-size: 15px;">${nome}</td>
              </tr>
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; color: #666; font-size: 13px;">E-mail</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; font-size: 15px;">
                  <a href="mailto:${email}" style="color: #C6A15B;">${email}</a>
                </td>
              </tr>
              ${telefone ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; color: #666; font-size: 13px;">Telefone</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; font-size: 15px;">${telefone}</td>
              </tr>` : ''}
              ${evento ? `
              <tr>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; color: #666; font-size: 13px;">Tipo de evento</td>
                <td style="padding: 10px 0; border-bottom: 1px solid #f0ebe2; font-size: 15px;">${evento}</td>
              </tr>` : ''}
              <tr>
                <td style="padding: 10px 0; color: #666; font-size: 13px; vertical-align: top; padding-top: 16px;">Mensagem</td>
                <td style="padding: 10px 0; font-size: 15px; line-height: 1.6; padding-top: 16px;">${mensagem.replace(/\n/g, '<br>')}</td>
              </tr>
            </table>
            <div style="margin-top: 32px; text-align: center;">
              <a href="mailto:${email}?subject=Re: Contato via site"
                 style="background: #C6A15B; color: #090909; padding: 12px 28px; text-decoration: none; font-size: 13px; letter-spacing: 0.1em; text-transform: uppercase;">
                Responder
              </a>
            </div>
          </div>
          <div style="padding: 16px; text-align: center; color: #aaa; font-size: 11px;">
            Enviado pelo formulário em duopianoencanto.com.br
          </div>
        </div>
      `,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('Erro ao enviar email:', err);
    return NextResponse.json({ erro: 'Falha ao enviar. Tente novamente.' }, { status: 500 });
  }
}

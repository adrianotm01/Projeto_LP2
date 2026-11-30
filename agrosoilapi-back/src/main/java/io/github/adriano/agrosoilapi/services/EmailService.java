package io.github.adriano.agrosoilapi.services;

import jakarta.mail.internet.MimeMessage;
import lombok.RequiredArgsConstructor;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class EmailService {

    private final JavaMailSender mailSender;

    public void enviarEmail(String para, String assunto, String linkRecuperacao) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom("AgroSoil Sistema <email@mail.com>");
            helper.setTo(para);
            helper.setSubject(assunto);

            String html = String.format("""
                <div style="margin:0; padding:0; background-color:#f4f6f8; font-family:Arial, sans-serif;">
                    
                    <table width="100%%" cellpadding="0" cellspacing="0" style="padding: 40px 0;">
                        <tr>
                            <td align="center">
                                
                                <table width="500" cellpadding="0" cellspacing="0" 
                                       style="background:#ffffff; border-radius:12px; overflow:hidden; box-shadow:0 4px 15px rgba(0,0,0,0.08);">
                                    
                                    <!-- HEADER -->
                                    <tr>
                                        <td style="background:#2e7d32; padding:20px; text-align:center;">
                                            <h1 style="color:white; margin:0; font-size:22px;">
                                                🌱 AgroSoil
                                            </h1>
                                        </td>
                                    </tr>

                                    <!-- BODY -->
                                    <tr>
                                        <td style="padding:30px;">
                                            
                                            <h2 style="margin-top:0; color:#333;">
                                                Recuperação de senha
                                            </h2>

                                            <p style="color:#555;">Olá,</p>

                                            <p style="color:#555;">
                                                Recebemos uma solicitação para redefinição de senha. Para continuar, clique no botão abaixo.
                                            </p>

                                            <div style="text-align:center; margin:30px 0;">
                                                <a href="%s"
                                                   target="_blank"
                                                   style="background:#2e7d32; color:#ffffff; text-decoration:none;
                                                          padding:14px 24px; border-radius:8px; font-weight:bold;
                                                          display:inline-block; font-size:14px;">
                                                    Redefinir senha
                                                </a>
                                            </div>

                                            <p style="color:#777; font-size:14px;">
                                                Se você não solicitou isso, ignore este e-mail.
                                            </p>
                                        </td>
                                    </tr>

                                    <!-- FOOTER -->
                                    <tr>
                                        <td style="background:#f1f1f1; padding:15px; text-align:center;">
                                            <p style="margin:0; font-size:12px; color:#777;">
                                                AgroSoil © 2026 
                                            </p>
                                        </td>
                                    </tr>

                                </table>

                            </td>
                        </tr>
                    </table>

                </div>
            """, linkRecuperacao, linkRecuperacao);

            helper.setText(html, true);
            mailSender.send(message);

        } catch (Exception e) {
            throw new RuntimeException("Erro ao enviar e-mail", e);
        }
    }
}
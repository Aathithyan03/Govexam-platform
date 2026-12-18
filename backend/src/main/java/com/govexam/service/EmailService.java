package com.govexam.service;

import jakarta.mail.internet.MimeMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import org.thymeleaf.TemplateEngine;
import org.thymeleaf.context.Context;

@Service
public class EmailService {

    private static final Logger log = LoggerFactory.getLogger(EmailService.class);

    private final JavaMailSender mailSender;
    private final TemplateEngine templateEngine;

    @Value("${app.mail.from}")
    private String fromEmail;

    @Value("${app.frontend.url}")
    private String frontendUrl;

    @Autowired
    public EmailService(JavaMailSender mailSender, TemplateEngine templateEngine) {
        this.mailSender = mailSender;
        this.templateEngine = templateEngine;
    }

    @Async("taskExecutor")
    public void sendVerificationEmail(String to, String name, String token) {
        Context ctx = new Context();
        ctx.setVariable("name", name);
        ctx.setVariable("verificationUrl", frontendUrl + "/verify-email?token=" + token);
        ctx.setVariable("appName", "GovExam Platform");
        sendEmail(to, "Verify Your Email - GovExam Platform", "email/verification", ctx);
    }

    @Async("taskExecutor")
    public void sendPasswordResetEmail(String to, String name, String token) {
        Context ctx = new Context();
        ctx.setVariable("name", name);
        ctx.setVariable("resetUrl", frontendUrl + "/reset-password?token=" + token);
        ctx.setVariable("appName", "GovExam Platform");
        sendEmail(to, "Password Reset Request - GovExam Platform", "email/password-reset", ctx);
    }

    @Async("taskExecutor")
    public void sendApplicationStatusEmail(String to, String name, String examTitle,
                                           String applicationNumber, String status, String remarks) {
        Context ctx = new Context();
        ctx.setVariable("name", name);
        ctx.setVariable("examTitle", examTitle);
        ctx.setVariable("applicationNumber", applicationNumber);
        ctx.setVariable("status", status);
        ctx.setVariable("remarks", remarks);
        ctx.setVariable("trackingUrl", frontendUrl + "/candidate/applications");
        sendEmail(to, "Application Status Update - " + examTitle, "email/application-status", ctx);
    }

    @Async("taskExecutor")
    public void sendExamNotificationEmail(String to, String name, String examTitle, String deadline) {
        Context ctx = new Context();
        ctx.setVariable("name", name);
        ctx.setVariable("examTitle", examTitle);
        ctx.setVariable("deadline", deadline);
        ctx.setVariable("examsUrl", frontendUrl + "/exams");
        sendEmail(to, "New Exam Notification: " + examTitle, "email/exam-notification", ctx);
    }

    private void sendEmail(String to, String subject, String template, Context ctx) {
        try {
            String htmlContent = templateEngine.process(template, ctx);
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");
            helper.setFrom(fromEmail);
            helper.setTo(to);
            helper.setSubject(subject);
            helper.setText(htmlContent, true);
            mailSender.send(message);
            log.info("Email sent to: {}", to);
        } catch (Exception e) {
            log.error("Failed to send email to {}: {}", to, e.getMessage());
        }
    }
}
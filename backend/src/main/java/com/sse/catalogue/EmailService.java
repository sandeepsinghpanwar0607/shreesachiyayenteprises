package com.sse.catalogue;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
@Service
public class EmailService {
  private static final Logger log = LoggerFactory.getLogger(EmailService.class);
  private final JavaMailSender mail;
  @Value("${app.company-email}") String company;
  @Value("${app.company-name}") String companyName;
  @Value("${spring.mail.username:}") String from;
  public EmailService(JavaMailSender mail){ this.mail = mail; }
  /** Sends the enquiry to the company and a confirmation to the customer. Returns false if SMTP failed (enquiry is still stored). */
  public boolean send(Inquiry q){
    try {
      SimpleMailMessage m = new SimpleMailMessage();
      if (!from.isBlank()) m.setFrom(from);
      m.setTo(company); m.setReplyTo(q.email);
      m.setSubject("New enquiry #" + q.id + (q.productName != null && !q.productName.isBlank() ? " - " + q.productName + " (" + q.modelNumber + ")" : " - General"));
      m.setText("Customer Name: " + q.customerName + "\nCompany: " + q.companyName + "\nEmail: " + q.email + "\nMobile: " + q.mobile
        + "\nProduct: " + q.productName + "\nModel Number: " + q.modelNumber + "\nQuantity: " + q.quantity + "\n\nMessage:\n" + q.message);
      mail.send(m);
      SimpleMailMessage c = new SimpleMailMessage();
      if (!from.isBlank()) c.setFrom(from);
      c.setTo(q.email);
      c.setSubject("We received your enquiry - " + companyName);
      c.setText("Dear " + q.customerName + ",\n\nThank you for contacting " + companyName + ". We have received your enquiry"
        + (q.productName != null && !q.productName.isBlank() ? " for " + q.productName + " (" + q.modelNumber + ")" : "")
        + " and our team will get back to you shortly.\n\nReference: #" + q.id + "\n\nRegards,\n" + companyName);
      mail.send(c);
      return true;
    } catch (Exception e) { log.warn("Enquiry email failed: {}", e.getMessage()); return false; }
  }
}

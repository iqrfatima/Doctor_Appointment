package com.example.DoctorAppointment.service;

import com.example.DoctorAppointment.entity.Appointment;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    private final String DOCTOR_EMAIL = "fiqra8140@gmail.com";

    public void sendDoctorMail(Appointment a) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(DOCTOR_EMAIL);
        msg.setSubject("New Appointment Request");
        msg.setText(
                "Patient: " + a.getPatientName() +
                        "\nDate: " + a.getDate() +
                        "\nTime: " + a.getTimeSlot() +
                        "\npatientName: " + a.getPatientEmail()+
                        "\nphone: " + a.getPhone()+
                        "\n\nConfirm here:\n" +
                        "http://localhost:8080/appointments/confirm/" + a.getId()
        );
        mailSender.send(msg);
    }

    public void sendPatientConfirmation(Appointment a) {
        SimpleMailMessage msg = new SimpleMailMessage();
        msg.setTo(a.getPatientEmail());
        msg.setSubject("Appointment Confirmed");
        msg.setText(
                "Your appointment is confirmed.\n\n" +
                        "Doctor: Dr. Nishath Fatima\n" +
                        "Date: " + a.getDate() +
                        "\nEmail:fiqra8140@gmail.com " +
                        "\nTime: " + a.getTimeSlot() +
                        "\nNOTE: once you receive the confirmation email for your appointment,Kindly proceed with the payment.The payment scanner is attached to the respective email."
        );
        mailSender.send(msg);
    }
}


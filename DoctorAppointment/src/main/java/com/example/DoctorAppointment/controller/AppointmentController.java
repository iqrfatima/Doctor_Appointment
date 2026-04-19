package com.example.DoctorAppointment.controller;

import com.example.DoctorAppointment.entity.Appointment;
import com.example.DoctorAppointment.entity.Status;
import com.example.DoctorAppointment.repository.AppointmentRepository;
import com.example.DoctorAppointment.service.EmailService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDate;
import jakarta.validation.Valid;
import java.time.LocalDate;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/appointments")
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;

    public AppointmentController(AppointmentRepository appointmentRepository) {
        this.appointmentRepository = appointmentRepository;
    }

    @Autowired
    private AppointmentRepository repo;

    @Autowired
    private EmailService emailService;

    @PostMapping("/test")
    public String test(@RequestBody Appointment a) {
        return a.getPatientName();
    }

//    @PostMapping("/book")
//    public Appointment book(@RequestBody Appointment appointment) {
//        appointment.setStatus(Status.PENDING);
//        return appointmentRepository.save(appointment);
//    }



    @PostMapping("/book")
    public String book(@Valid @RequestBody Appointment appointment) {

        if (appointment.getDate().isBefore(LocalDate.now())) {
            return "Error: Cannot book appointment for past dates";
        }

        appointment.setStatus(Status.PENDING);
        Appointment saved = repo.save(appointment);

        emailService.sendDoctorMail(saved);
        return "Appointment request sent";
    }
//     1️⃣ Book appointment
//    @PostMapping("/book")
//    public String book(@RequestBody Appointment appointment) {
//        appointment.setStatus(Status.PENDING);
//        Appointment saved = repo.save(appointment);
//
//        emailService.sendDoctorMail(saved);
//        return "Appointment request sent";
//    }



    // 2️⃣ Doctor confirms
    @GetMapping("/confirm/{id}")
    public String confirm(@PathVariable Long id) {
        Appointment appt = repo.findById(id).orElseThrow();
        appt.setStatus(Status.CONFIRMED);
        repo.save(appt);

        emailService.sendPatientConfirmation(appt);
        return "Appointment confirmed successfully";
    }


}


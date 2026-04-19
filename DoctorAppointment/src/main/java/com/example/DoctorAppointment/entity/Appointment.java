package com.example.DoctorAppointment.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
import jakarta.validation.constraints.FutureOrPresent;
@Entity // jpa entity tells jpa that this class should be mapped to db
@Data //generates getter and setters
@Table(
        uniqueConstraints = @UniqueConstraint(
                columnNames = {"date", "timeSlot"}
        )
)
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;



    private String patientName;
    private String patientEmail;
    private String phone;
    @FutureOrPresent(message = "Appointment date must be today or in the future")
    private LocalDate date;
    private String timeSlot;

    @Enumerated(EnumType.STRING)
    private Status status;

}


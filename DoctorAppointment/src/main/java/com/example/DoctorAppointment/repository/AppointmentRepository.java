package com.example.DoctorAppointment.repository;

import com.example.DoctorAppointment.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AppointmentRepository
        extends JpaRepository<Appointment, Long> {
}


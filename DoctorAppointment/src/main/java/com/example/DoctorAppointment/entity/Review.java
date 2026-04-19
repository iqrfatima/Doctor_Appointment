package com.example.DoctorAppointment.entity;

import jakarta.persistence.*;
import lombok.Data;

import java.time.LocalDateTime;

@Entity
    @Data
    public class Review {

        @Id
        @GeneratedValue(strategy = GenerationType.IDENTITY)
        private Long id;

        private String name;

        @Column(length = 1000)
        private String review;

        private LocalDateTime createdAt = LocalDateTime.now();
    }



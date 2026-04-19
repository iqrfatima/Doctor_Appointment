package com.example.DoctorAppointment.controller;

import com.example.DoctorAppointment.entity.Review;
import com.example.DoctorAppointment.repository.ReviewRepository;
import org.springframework.data.domain.Sort;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/reviews")
@CrossOrigin(origins = "http://localhost:5173")
public class ReviewController {

    private final ReviewRepository repo;

    public ReviewController(ReviewRepository repo) {
        this.repo = repo;
    }

    // Save review
    @PostMapping
    public Review addReview(@RequestBody Review review) {
        return repo.save(review);
    }

    // Get all reviews
    @GetMapping
    public List<Review> getReviews() {
        return repo.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }
}

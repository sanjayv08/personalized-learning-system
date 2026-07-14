package com.example.learning.config;

import com.example.learning.entities.*;
import com.example.learning.repositories.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Component
public class AppStartupRunner implements CommandLineRunner {

    private final UserRepository userRepository;
    private final QuizQuestionRepository quizQuestionRepository;
    private final ProgressLogRepository progressLogRepository;
    private final AchievementRepository achievementRepository;
    private final PasswordEncoder passwordEncoder;

    public AppStartupRunner(UserRepository userRepository,
                            QuizQuestionRepository quizQuestionRepository,
                            ProgressLogRepository progressLogRepository,
                            AchievementRepository achievementRepository,
                            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.quizQuestionRepository = quizQuestionRepository;
        this.progressLogRepository = progressLogRepository;
        this.achievementRepository = achievementRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUsers();
        seedQuestions();
    }

    private void seedUsers() {
        if (userRepository.count() == 0) {
            System.out.println("🌱 Database is empty. Seeding default users...");

            // 1. Create default Student
            User student = new User(
                    "Sanjay Kumar",
                    "student@example.com",
                    passwordEncoder.encode("Password@123"),
                    Role.STUDENT
            );
            student.setCareerGoal("Full-Stack Web Developer");
            student.setCurrentLevel("BEGINNER");
            student.setTotalXp(300); // Give some starting XP
            student.setStreakCount(3);
            student.setLastActiveDate(LocalDate.now().minusDays(1));
            User savedStudent = userRepository.save(student);

            // Seed initial progress logs for the student (useful for charts)
            progressLogRepository.save(new ProgressLog(savedStudent, 100, "Signed up on the platform"));
            progressLogRepository.save(new ProgressLog(savedStudent, 100, "Completed placement readiness orientation"));
            progressLogRepository.save(new ProgressLog(savedStudent, 100, "Completed fundamental syntax quiz"));

            // Seed an initial achievement
            achievementRepository.save(new Achievement(savedStudent, "Early Bird", "Registered on the platform and started learning!"));

            // 2. Create default Admin
            User admin = new User(
                    "Professor Sharma",
                    "admin@example.com",
                    passwordEncoder.encode("Password@123"),
                    Role.ADMIN
            );
            userRepository.save(admin);

            System.out.println("✅ Users seeded successfully!");
            System.out.println("   - Student login: student@example.com / Password@123");
            System.out.println("   - Admin login: admin@example.com / Password@123");
        }
    }

    private void seedQuestions() {
        if (quizQuestionRepository.count() == 0) {
            System.out.println("🌱 Seeding quiz questions pool...");

            List<QuizQuestion> questions = Arrays.asList(
                // 1. DSA Questions
                new QuizQuestion(
                    "DSA",
                    "What is the average time complexity of searching an element in a balanced Binary Search Tree (BST)?",
                    "O(1)|O(log N)|O(N)|O(N log N)",
                    "O(log N)",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "DSA",
                    "Which data structure operates on a Last In First Out (LIFO) basis?",
                    "Queue|Queue List|Stack|Hash Map",
                    "Stack",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "DSA",
                    "Which of the following sorting algorithms has the best worst-case time complexity?",
                    "Bubble Sort|Insertion Sort|Selection Sort|Merge Sort",
                    "Merge Sort",
                    "INTERMEDIATE"
                ),

                // 2. Web Dev Questions
                new QuizQuestion(
                    "Web Dev",
                    "Which React hook is commonly used to perform side effects in functional components?",
                    "useState|useEffect|useContext|useReducer",
                    "useEffect",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "Web Dev",
                    "What is the purpose of the 'alt' attribute inside an image tag in HTML?",
                    "Specifies source link|Sets image width|Provides alternative text description|Defines alignment styles",
                    "Provides alternative text description",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "Web Dev",
                    "Which HTTP status code represents a successful resource creation?",
                    "200 OK|201 Created|204 No Content|302 Found",
                    "201 Created",
                    "INTERMEDIATE"
                ),

                // 3. AI/ML Questions
                new QuizQuestion(
                    "AI/ML",
                    "What does the term 'overfitting' mean in Machine Learning?",
                    "Model performs well on training data but poorly on unseen test data|Model performs poorly on both training and test data|Model is too simple to capture trends|Model parameters are initialized to zero",
                    "Model performs well on training data but poorly on unseen test data",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "AI/ML",
                    "Which algorithm is widely used for supervised classification tasks by splitting data on features?",
                    "K-Means Clustering|Linear Regression|Decision Tree|Principal Component Analysis (PCA)",
                    "Decision Tree",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "AI/ML",
                    "In deep learning, what is the purpose of an Activation Function?",
                    "To normalize features|To introduce non-linearity into the network|To initialize weight weights|To calculate predictions error rate",
                    "To introduce non-linearity into the network",
                    "INTERMEDIATE"
                ),

                // 4. Databases Questions
                new QuizQuestion(
                    "Databases",
                    "Which SQL constraint prevents duplicate values in a column?",
                    "NOT NULL|DEFAULT|UNIQUE|FOREIGN KEY",
                    "UNIQUE",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "Databases",
                    "What does the acronym ACID stand for in database transaction management?",
                    "Accuracy, Consistency, Integration, Durability|Atomicity, Consistency, Isolation, Durability|Atomicity, Concurrency, Isolation, Distribution|Access, Control, Indexing, Durability",
                    "Atomicity, Consistency, Isolation, Durability",
                    "INTERMEDIATE"
                ),

                // 5. System Design Questions
                new QuizQuestion(
                    "System Design",
                    "Which technique is used to distribute network traffic across multiple servers?",
                    "Caching|Load Balancing|Database Indexing|Sharding",
                    "Load Balancing",
                    "BEGINNER"
                ),
                new QuizQuestion(
                    "System Design",
                    "What is the primary benefit of utilizing a Content Delivery Network (CDN)?",
                    "Secures database tables|Reduces latency by serving assets from geographical edge locations|Compresses image uploads on-the-fly|Automates server backups",
                    "Reduces latency by serving assets from geographical edge locations",
                    "INTERMEDIATE"
                )
            );

            quizQuestionRepository.saveAll(questions);
            System.out.println("✅ Seeding completed! Seeded " + questions.size() + " questions.");
        }
    }
}

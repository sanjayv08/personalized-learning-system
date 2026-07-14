package com.example.learning.services;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.*;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    @Value("${gemini.api.url}")
    private String apiUrl;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public String generateContent(String prompt) {
        if (apiKey == null || apiKey.isEmpty() || apiKey.equals("YOUR_GEMINI_API_KEY")) {
            System.out.println("[WARN] Gemini API Key is missing. Falling back to local AI Simulator.");
            return simulateLocalAIResponse(prompt);
        }

        try {
            String url = apiUrl + "?key=" + apiKey;

            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Construct payload: { "contents": [{ "parts": [{ "text": prompt }] }] }
            Map<String, Object> part = new HashMap<>();
            part.put("text", prompt);

            Map<String, Object> content = new HashMap<>();
            content.put("parts", Collections.singletonList(part));

            Map<String, Object> payload = new HashMap<>();
            payload.put("contents", Collections.singletonList(content));

            String jsonPayload = objectMapper.writeValueAsString(payload);
            HttpEntity<String> entity = new HttpEntity<>(jsonPayload, headers);

            ResponseEntity<String> responseEntity = restTemplate.postForEntity(url, entity, String.class);
            
            if (responseEntity.getStatusCode().is2xxSuccessful() && responseEntity.getBody() != null) {
                JsonNode root = objectMapper.readTree(responseEntity.getBody());
                JsonNode candidates = root.path("candidates");
                if (candidates.isArray() && !candidates.isEmpty()) {
                    JsonNode textNode = candidates.get(0)
                            .path("content")
                            .path("parts")
                            .get(0)
                            .path("text");
                    return textNode.asText();
                }
            }
            
            System.out.println("[WARN] Empty response from Gemini API. Falling back to local AI Simulator.");
            return simulateLocalAIResponse(prompt);

        } catch (Exception e) {
            System.out.println("[ERROR] Gemini API Error: " + e.getMessage() + ". Falling back to local AI Simulator.");
            return simulateLocalAIResponse(prompt);
        }
    }

    private String simulateLocalAIResponse(String prompt) {
        String lower = prompt.toLowerCase();
        
        // 1. If it requests a Roadmap JSON (contains "json" and "roadmap")
        if (lower.contains("roadmap") || lower.contains("json")) {
            if (lower.contains("frontend") || lower.contains("web")) {
                return getMockWebDevRoadmap();
            } else if (lower.contains("data structures") || lower.contains("dsa")) {
                return getMockDSARoadmap();
            } else if (lower.contains("ai") || lower.contains("ml") || lower.contains("machine learning")) {
                return getMockAIMLRoadmap();
            } else {
                return getMockGeneralRoadmap();
            }
        }

        // 2. Chat Q&A mock simulations
        if (lower.contains("react") || lower.contains("component")) {
            return "React is a modular JavaScript library for building user interfaces. It relies on components (reusable UI units), state (local data variables), and props (parameters passed between components). You can think of it as compiling HTML inside Javascript (JSX) to make dynamic, responsive applications.";
        }
        if (lower.contains("dsa") || lower.contains("array") || lower.contains("link")) {
            return "Data Structures and Algorithms (DSA) form the foundation of computer science. Dynamic arrays allow O(1) random access but require O(N) for insertions. Linked Lists offer fast O(1) insertion but require sequential traversal O(N). Let me know if you would like code examples!";
        }
        if (lower.contains("spring") || lower.contains("boot")) {
            return "Spring Boot is a powerful Java-based enterprise framework. It implements Dependency Injection (DI) and Inversion of Control (IoC). Key annotations include @RestController (declares API routes), @Service (business logic), @Repository (JPA database adapters), and @Autowired (dependency wiring).";
        }
        if (lower.contains("sql") || lower.contains("mysql")) {
            return "MySQL is a relational database management system (RDBMS) which structures data in rows and tables, utilizing foreign keys for relations. In contrast, Non-Relational databases (NoSQL) store data as dynamic JSON objects or key-value pairs.";
        }

        return "I am your AI Mentor! Based on your goal, you are on the right track. Try studying core concepts, attempting quizzes to evaluate your strengths, and working on placements. Let me know if you have specific coding questions!";
    }

    private String getMockWebDevRoadmap() {
        return "{\n" +
                "  \"careerGoal\": \"Frontend Web Developer\",\n" +
                "  \"modules\": [\n" +
                "    { \"title\": \"HTML5 & CSS3 Essentials\", \"resourceLink\": \"https://www.w3schools.com/html/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 100 },\n" +
                "    { \"title\": \"Modern JavaScript ES6+\", \"resourceLink\": \"https://javascript.info/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 120 },\n" +
                "    { \"title\": \"ReactJS Core Foundations\", \"resourceLink\": \"https://react.dev/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 150 },\n" +
                "    { \"title\": \"State Management (Redux/Context)\", \"resourceLink\": \"https://redux-toolkit.js.org/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 180 },\n" +
                "    { \"title\": \"Vercel Deployment & Build Optimization\", \"resourceLink\": \"https://vercel.com/docs\", \"difficulty\": \"ADVANCED\", \"xpValue\": 200 }\n" +
                "  ]\n" +
                "}";
    }

    private String getMockDSARoadmap() {
        return "{\n" +
                "  \"careerGoal\": \"DSA Coding Specialist\",\n" +
                "  \"modules\": [\n" +
                "    { \"title\": \"Complexity Analysis & Arrays\", \"resourceLink\": \"https://www.geeksforgeeks.org/analysis-of-algorithms/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 100 },\n" +
                "    { \"title\": \"Stack, Queues & Linked Lists\", \"resourceLink\": \"https://www.geeksforgeeks.org/data-structures/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 120 },\n" +
                "    { \"title\": \"Binary Trees & Tree Traversals\", \"resourceLink\": \"https://www.geeksforgeeks.org/binary-tree-data-structure/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 150 },\n" +
                "    { \"title\": \"Graph Algorithms (BFS/DFS/Dijkstra)\", \"resourceLink\": \"https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 180 },\n" +
                "    { \"title\": \"Dynamic Programming (DP)\", \"resourceLink\": \"https://www.geeksforgeeks.org/dynamic-programming/\", \"difficulty\": \"ADVANCED\", \"xpValue\": 200 }\n" +
                "  ]\n" +
                "}";
    }

    private String getMockAIMLRoadmap() {
        return "{\n" +
                "  \"careerGoal\": \"AI/ML Engineer\",\n" +
                "  \"modules\": [\n" +
                "    { \"title\": \"Python for Data Science (NumPy/Pandas)\", \"resourceLink\": \"https://pandas.pydata.org/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 100 },\n" +
                "    { \"title\": \"Linear Algebra & Statistics basics\", \"resourceLink\": \"https://www.khanacademy.org/math/linear-algebra\", \"difficulty\": \"BEGINNER\", \"xpValue\": 120 },\n" +
                "    { \"title\": \"Supervised Learning Models\", \"resourceLink\": \"https://scikit-learn.org/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 150 },\n" +
                "    { \"title\": \"Neural Networks & PyTorch basics\", \"resourceLink\": \"https://pytorch.org/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 180 },\n" +
                "    { \"title\": \"Fine-tuning LLMs (HuggingFace)\", \"resourceLink\": \"https://huggingface.co/docs\", \"difficulty\": \"ADVANCED\", \"xpValue\": 200 }\n" +
                "  ]\n" +
                "}";
    }

    private String getMockGeneralRoadmap() {
        return "{\n" +
                "  \"careerGoal\": \"Full-Stack Software Engineer\",\n" +
                "  \"modules\": [\n" +
                "    { \"title\": \"Basic Programming Syntax\", \"resourceLink\": \"https://javascript.info/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 100 },\n" +
                "    { \"title\": \"Object-Oriented Design\", \"resourceLink\": \"https://www.geeksforgeeks.org/object-oriented-programming-oops-concept-in-java/\", \"difficulty\": \"BEGINNER\", \"xpValue\": 120 },\n" +
                "    { \"title\": \"Database normalization & SQL\", \"resourceLink\": \"https://www.w3schools.com/sql/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 150 },\n" +
                "    { \"title\": \"RESTful APIs development\", \"resourceLink\": \"https://spring.io/guides/tutorials/rest/\", \"difficulty\": \"INTERMEDIATE\", \"xpValue\": 180 },\n" +
                "    { \"title\": \"System Architecture & Cloud Scaling\", \"resourceLink\": \"https://aws.amazon.com/getting-started/\", \"difficulty\": \"ADVANCED\", \"xpValue\": 200 }\n" +
                "  ]\n" +
                "}";
    }
}

package com.doconnect.auth.security;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.Base64;

@Component
@RequiredArgsConstructor
public class GoogleTokenVerifier {

    private static final String GOOGLE_CLIENT_ID = "499615731469-7qdsplgl2stip38dnn66mcasipt5m919.apps.googleusercontent.com";
    private static final ObjectMapper mapper = new ObjectMapper();

    public String verifyToken(String token) throws Exception {
        try {
            // JWT tokens have 3 parts separated by dots: header.payload.signature
            String[] parts = token.split("\\.");
            if (parts.length != 3) {
                throw new Exception("Invalid token format");
            }

            // Decode the payload (second part)
            String payload = new String(Base64.getUrlDecoder().decode(parts[1]));
            JsonNode jsonNode = mapper.readTree(payload);

            // Verify audience matches
            if (jsonNode.has("aud")) {
                String audience = jsonNode.get("aud").asText();
                if (!audience.equals(GOOGLE_CLIENT_ID)) {
                    throw new Exception("Invalid audience");
                }
            }

            // Extract and return the subject (user ID)
            if (jsonNode.has("sub")) {
                return jsonNode.get("sub").asText();
            } else {
                throw new Exception("No subject found in token");
            }
        } catch (Exception e) {
            throw new Exception("Failed to verify Google token: " + e.getMessage(), e);
        }
    }
}

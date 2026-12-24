package com.sse.catalogue;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;
@Service
public class JwtService {
  private final SecretKey key;
  public JwtService(@Value("${app.jwt-secret}") String secret){ key = Keys.hmacShaKeyFor(secret.getBytes(StandardCharsets.UTF_8)); }
  public String create(String user){ return Jwts.builder().subject(user).issuedAt(new Date()).expiration(new Date(System.currentTimeMillis() + 8L * 3600_000)).signWith(key).compact(); }
  public String parse(String t){ try { return Jwts.parser().verifyWith(key).build().parseSignedClaims(t).getPayload().getSubject(); } catch (Exception e) { return null; } }
}

package com.sse.catalogue;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.Map;
@RestController @RequestMapping("/api/auth")
public class AuthController {
  private final AdminUserRepository users; private final PasswordEncoder enc; private final JwtService jwt;
  public AuthController(AdminUserRepository u, PasswordEncoder e, JwtService j){ users = u; enc = e; jwt = j; }
  @PostMapping("/login") public Map<String,String> login(@RequestBody Dtos.Login r){
    AdminUser u = users.findByUsername(r.username() == null ? "" : r.username()).orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials"));
    if (r.password() == null || !enc.matches(r.password(), u.passwordHash)) throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Invalid credentials");
    return Map.of("token", jwt.create(u.username));
  }
}

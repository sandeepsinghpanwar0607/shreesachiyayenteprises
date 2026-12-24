package com.sse.catalogue;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;
import java.nio.file.*;
import java.util.*;
@Service
public class StorageService {
  private final Path root;
  public StorageService(@Value("${app.upload-dir}") String dir) throws IOException { root = Paths.get(dir).toAbsolutePath(); Files.createDirectories(root); }
  public Path root(){ return root; }
  public String save(MultipartFile f, String kind) throws IOException {
    String name = Optional.ofNullable(f.getOriginalFilename()).orElse("").toLowerCase();
    String ext = name.contains(".") ? name.substring(name.lastIndexOf('.') + 1) : "";
    Set<String> ok = kind.equals("pdf") ? Set.of("pdf") : Set.of("jpg","jpeg","png","webp","gif");
    if (!ok.contains(ext)) throw new IllegalArgumentException("Unsupported file type: ." + ext);
    String fn = UUID.randomUUID() + "." + ext;
    Files.copy(f.getInputStream(), root.resolve(fn));
    return "/uploads/" + fn;
  }
}

package com.sse.catalogue;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.*;
@Configuration
public class WebConfig implements WebMvcConfigurer {
  private final StorageService storage;
  public WebConfig(StorageService s){ storage = s; }
  @Override public void addResourceHandlers(ResourceHandlerRegistry r){ r.addResourceHandler("/uploads/**").addResourceLocations(storage.root().toUri().toString()); }
}

package com.sse.catalogue;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.persistence.AttributeConverter;
import jakarta.persistence.Converter;
import java.util.*;
public class Converters {
  static final ObjectMapper M = new ObjectMapper();
  @Converter public static class ListConv implements AttributeConverter<List<String>, String> {
    public String convertToDatabaseColumn(List<String> l){ try { return M.writeValueAsString(l == null ? List.of() : l); } catch (Exception e) { return "[]"; } }
    public List<String> convertToEntityAttribute(String s){ try { return s == null || s.isBlank() ? new ArrayList<>() : M.readValue(s, new TypeReference<List<String>>(){}); } catch (Exception e) { return new ArrayList<>(); } }
  }
  @Converter public static class MapConv implements AttributeConverter<Map<String,String>, String> {
    public String convertToDatabaseColumn(Map<String,String> m){ try { return M.writeValueAsString(m == null ? Map.of() : m); } catch (Exception e) { return "{}"; } }
    public Map<String,String> convertToEntityAttribute(String s){ try { return s == null || s.isBlank() ? new LinkedHashMap<>() : M.readValue(s, new TypeReference<LinkedHashMap<String,String>>(){}); } catch (Exception e) { return new LinkedHashMap<>(); } }
  }
}

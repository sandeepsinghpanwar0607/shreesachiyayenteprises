package com.sse.catalogue;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import java.util.*;
@Component
public class DataSeeder implements CommandLineRunner {
  private final CategoryRepository cats; private final ProductRepository products; private final AdminUserRepository users; private final PasswordEncoder enc;
  @Value("${app.admin-username}") String adminUser; @Value("${app.admin-password}") String adminPass;
  public DataSeeder(CategoryRepository c, ProductRepository p, AdminUserRepository u, PasswordEncoder e){ cats = c; products = p; users = u; enc = e; }
  // category, product, model, short, sensing range, voltage, output, connection, material, features(;), applications(;)
  static final String[][] ROWS = {
    {"Photoelectric Sensors","Diffuse Photoelectric Sensor","SSE-PE-D400","Compact diffuse reflective sensor for reliable object detection.","Up to 400 mm","10-30 V DC","PNP / NPN, NO+NC","M12 4-pin connector","ABS housing, PMMA lens","Adjustable sensitivity;LED status indicator;Short-circuit protection","Conveyor counting;Packaging lines;Material handling"},
    {"Inductive Sensors","Cylindrical Inductive Sensor M18","SSE-IN-M18-8","Robust threaded sensor for non-contact metal detection.","8 mm","10-30 V DC","PNP, NO","M12 4-pin connector","Nickel-plated brass","IP67 protection;High switching frequency;Vibration resistant","Machine tools;Automotive assembly;Press monitoring"},
    {"Capacitive Sensors","Capacitive Sensor M30","SSE-CA-M30-15","Detects metals and non-metals including liquids, powders and granules.","Up to 15 mm (adjustable)","10-30 V DC","PNP, NO","2 m PVC cable","PBT housing","Sensitivity potentiometer;Detects through container walls;LED indicator","Level detection;Plastic and glass detection;Bulk material"},
    {"Proximity Sensors","Flat Proximity Sensor","SSE-PR-F25-6","Low-profile proximity sensor for tight mounting spaces.","6 mm","10-30 V DC","PNP, NO","M8 3-pin connector","Stainless steel / PBT","Compact flat design;Reverse polarity protection;Long service life","Assembly machines;Robotics;Packaging"},
    {"Ultrasonic Sensors","Ultrasonic Distance Sensor","SSE-US-M18-1000","Non-contact distance measurement regardless of colour or transparency.","60 - 1000 mm","12-30 V DC","4-20 mA / PNP","M12 5-pin connector","PBT, epoxy resin transducer","Teach-in button;Temperature compensation;Insensitive to colour","Tank level;Roll diameter;Pallet detection"},
    {"Pressure Sensors","Industrial Pressure Transmitter","SSE-PT-250","Stainless steel pressure transmitter for hydraulics and process lines.","Range 0 - 250 bar","10-30 V DC","4-20 mA","G1/4 thread, DIN 43650 plug","Stainless steel 316L","High accuracy;Overpressure resistant;Compact design","Hydraulic systems;Pumps;Process plants"},
    {"Temperature Sensors","PT100 RTD Temperature Sensor","SSE-TS-PT100","Precision RTD probe for process temperature monitoring.","-50 to 400 deg C","Passive (PT100)","PT100, 3-wire","Terminal head / cable","Stainless steel 304 sheath","Fast response;Excellent linearity;Custom probe length","Ovens;Boilers;HVAC;Food processing"},
    {"Laser Sensors","Laser Distance Sensor","SSE-LS-100","Visible red laser sensor for precise positioning and measurement.","0.1 - 10 m","18-30 V DC","4-20 mA / RS485","M12 8-pin connector","Aluminium housing","Class 2 laser;High repeatability;Fast response","Positioning;Crane control;Thickness checks"},
    {"Safety Sensors","Safety Light Curtain","SSE-SF-LC30","Protective light curtain for hand and finger protection.","Up to 6 m range","24 V DC","Dual-channel OSSD","M12 5-pin connector","Aluminium profile","Dual-channel safety outputs;Easy alignment;Robust housing","Press brakes;Robot cells;Packaging machines"},
    {"Vision Sensors","Smart Vision Sensor","SSE-VS-200","All-in-one vision sensor for inspection, counting and presence checks.","Working distance 50 - 300 mm","24 V DC","PNP / Ethernet","M12 + RJ45","Aluminium housing","Built-in lighting;Easy setup software;Multiple inspection tools","Quality inspection;Label checks;Assembly verification"},
    {"Level Sensors","Float Level Switch","SSE-LV-FS","Simple and dependable float switch for liquid level control.","Fixed switching point","Up to 240 V AC/DC","SPDT contact","2 m cable","Polypropylene / SS 316","No power needed;Chemical resistant;Easy installation","Water tanks;Sumps;Coolant tanks"},
    {"Flow Sensors","Paddle Wheel Flow Sensor","SSE-FL-PD25","Insertion flow sensor for water and low-viscosity liquids.","0.3 - 10 m/s","5-24 V DC","Pulse / 4-20 mA","Cable / M12","PVC / brass body","Low pressure drop;Wide flow range;Easy insertion","Water treatment;Cooling circuits;Dosing"},
    {"Encoders","Incremental Rotary Encoder","SSE-EN-I58","Rugged incremental encoder for speed and position feedback.","Up to 5000 PPR","5-30 V DC","A, B, Z (HTL/TTL)","M23 / cable","Aluminium housing, steel shaft","High resolution;Shock resistant;Solid shaft","Motors;Conveyors;CNC machines"},
    {"Barcode Scanners","2D Barcode Scanner","SSE-BS-2D","Fixed-mount 1D/2D code reader for traceability.","Reading distance 40 - 300 mm","5-24 V DC","RS232 / USB / Ethernet","M12 + RJ45","Plastic housing","Reads 1D and 2D codes;Fast decoding;Configurable","Logistics;Traceability;Packaging"},
    {"Measurement Sensors","Linear Displacement Sensor","SSE-MS-LD100","LVDT-type sensor for accurate linear position measurement.","0 - 100 mm stroke","10-30 V DC","0-10 V / 4-20 mA","Cable / M12","Stainless steel","High linearity;Contactless core;Long life","Test benches;Gauging;Automation"},
    {"Industrial Accessories","M12 Connector Cable","SSE-AC-M12-5M","Shielded M12 sensor cable with moulded connector.","Not applicable","Up to 250 V","4-pin, straight / angled","M12 female connector","PUR cable, brass nut","IP67 rated;Oil resistant;Flexible cable","Sensor wiring;Machine building;Panels"}
  };
  @Override public void run(String... args){
    if (users.findByUsername(adminUser).isEmpty()) { AdminUser u = new AdminUser(); u.username = adminUser; u.passwordHash = enc.encode(adminPass); users.save(u); }
    if (cats.count() > 0) return;
    int i = 0;
    for (String[] r : ROWS) {
      Category c = new Category(); c.name = r[0]; c.description = "Industrial " + r[0].toLowerCase() + " for automation and process control."; c = cats.save(c);
      Product p = new Product();
      p.name = r[1]; p.brand = "SSE"; p.modelNumber = r[2]; p.shortDescription = r[3]; p.category = c; p.featured = i++ < 8;
      p.description = r[3] + " Built for dependable operation in demanding industrial environments.";
      p.features = new ArrayList<>(Arrays.asList(r[9].split(";"))); p.applications = new ArrayList<>(Arrays.asList(r[10].split(";")));
      p.benefits = new ArrayList<>(List.of("Reliable long-term performance", "Easy installation and integration", "Backed by technical support from SSE"));
      p.specs = new LinkedHashMap<>();
      p.specs.put("Operating Voltage", r[5]); p.specs.put("Sensing Distance", r[4]); p.specs.put("Output Type", r[6]); p.specs.put("Connection", r[7]); p.specs.put("Material", r[8]);
      products.save(p);
    }
  }
}

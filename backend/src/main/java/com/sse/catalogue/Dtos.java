package com.sse.catalogue;

import jakarta.validation.constraints.*;
import java.util.*;

public final class Dtos {

    public record Login(
            String username,
            String password
    ) {}


    // PRODUCT REQUEST

    public record ProductReq(

            @NotBlank String name,

            String brand,

            @NotBlank String modelNumber,

            String shortDescription,

            String description,

            Long categoryId,

            List<String> images,

            List<String> features,

            List<String> applications,

            List<String> benefits,

            Map<String, String> specs,

            String datasheetUrl,

            boolean featured

    ) {}


    // CATEGORY REQUEST

    public record CategoryReq(

            @NotBlank String name,

            String description,

            Long parentId

    ) {}


    // INQUIRY REQUEST

    public record InquiryReq(

            @NotBlank String customerName,

            String companyName,

            @NotBlank @Email String email,

            @NotBlank String mobile,

            String productName,

            String modelNumber,

            String quantity,

            @NotBlank String message,

            String type

    ) {}


    // INQUIRY STATUS

    public record StatusReq(

            @NotBlank String status

    ) {}

}
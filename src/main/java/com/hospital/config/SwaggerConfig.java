package com.hospital.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

/**
 * Swagger / OpenAPI 3 configuration.
 *
 * Swagger UI: http://localhost:8080/api/swagger-ui.html
 * API Docs : http://localhost:8080/api/v3/api-docs
 */
@Configuration
public class SwaggerConfig {

    @Bean
    public OpenAPI hospitalManagementOpenAPI() {
        return new OpenAPI()
                .info(apiInfo())
                .servers(List.of(
                        new Server().url("http://localhost:8080/api").description("Local Development"),
                        new Server().url("https://hospital.example.com/api").description("Production")
                ))
                .addSecurityItem(new SecurityRequirement().addList("bearerAuth"))
                .components(new Components()
                        .addSecuritySchemes("bearerAuth",
                                new SecurityScheme()
                                        .name("bearerAuth")
                                        .type(SecurityScheme.Type.HTTP)
                                        .scheme("bearer")
                                        .bearerFormat("JWT")));
    }

    private Info apiInfo() {
        return new Info()
                .title("Hospital Management System API")
                .description("REST APIs for managing hospital users: doctors, nurses, employees, in-patients, and out-patients")
                .version("v1.0.0")
                .contact(new Contact()
                        .name("Hospital IT Team")
                        .email("it@hospital.com")
                        .url("https://hospital.example.com"))
                .license(new License()
                        .name("Apache 2.0")
                        .url("https://springdoc.org"));
    }
}

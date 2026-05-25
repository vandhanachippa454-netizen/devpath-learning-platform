package com.devpath.api.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI openAPI() {
        return new OpenAPI()
            .info(new Info()
                .title("DevPath Sample API")
                .description("A complete Spring Boot REST API for learning and practice. " +
                    "Use the DevPath API Lab to test these endpoints interactively.")
                .version("1.0.0")
                .contact(new Contact()
                    .name("DevPath Learning Platform")
                    .url("http://localhost:3000"))
                .license(new License().name("MIT")))
            .servers(List.of(
                new Server().url("http://localhost:8080").description("Local development")
            ));
    }
}

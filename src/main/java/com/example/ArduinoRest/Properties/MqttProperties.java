package com.example.ArduinoRest.Properties;

import lombok.Data;
import org.springframework.boot.context.properties.ConfigurationProperties;

@Data
@ConfigurationProperties(prefix = "mqtt")
public class MqttProperties {
    private String broker;
    private String clientId;
    private String username;
    private String password;

    private Topic topic = new Topic();

    @Data
    public static class Topic {
        private String sensors;
    }
}

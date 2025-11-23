package com.example.ArduinoRest;

import com.example.ArduinoRest.Properties.MqttProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(MqttProperties.class)
public class ArduinoRestApplication {

	public static void main(String[] args) {
		SpringApplication.run(ArduinoRestApplication.class, args);
	}
}

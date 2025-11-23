package com.example.ArduinoRest.mqtt;


import com.example.ArduinoRest.DTO.SensorDto;
import com.example.ArduinoRest.Properties.MqttProperties;
import com.example.ArduinoRest.Services.SensorDataService;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.eclipse.paho.client.mqttv3.*;
import org.springframework.stereotype.Service;


@Slf4j
@Service
@RequiredArgsConstructor
public class MqttService {

    private final MqttClient mqttClient;
    private final MqttProperties properties;
    private final SensorDataService sensorDataService;
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostConstruct
    public void subscribe() {
        try {
            mqttClient.subscribe(properties.getTopic().getSensors(), this::handleMessage);
            log.info("Subscribed to topic: {}", properties.getTopic().getSensors());
        } catch (MqttException e) {
            log.error("Failed to subscribe to MQTT topic", e);
        }
    }

    private void handleMessage(String topic, MqttMessage message) {
        try {
            String json = new String(message.getPayload());
            log.info("Received MQTT message: {}", json);

            SensorDto data = objectMapper.readValue(json, SensorDto.class);
            log.info("Parsed data: temperature={}, humidity={}",
                    data.getTemperature(),
                    data.getHumidity()
            );

            sensorDataService.save(data);
            log.info("Sensor data saved to DB");

        } catch (Exception e) {
            log.error("Failed to parse MQTT message", e);
        }
    }
}

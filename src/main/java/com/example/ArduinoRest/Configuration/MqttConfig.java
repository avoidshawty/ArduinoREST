package com.example.ArduinoRest.Configuration;

import com.example.ArduinoRest.Properties.MqttProperties;
import lombok.RequiredArgsConstructor;
import org.eclipse.paho.client.mqttv3.MqttAsyncClient;
import org.eclipse.paho.client.mqttv3.MqttClient;
import org.eclipse.paho.client.mqttv3.MqttConnectOptions;
import org.eclipse.paho.client.mqttv3.persist.MemoryPersistence;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import javax.net.ssl.SSLSocketFactory;

@Configuration
@RequiredArgsConstructor
public class MqttConfig {

    private final MqttProperties properties;

    @Bean
    public MqttClient mqttClient(MqttProperties properties) throws Exception {

        MqttClient client = new MqttClient(properties.getBroker(), properties.getClientId(), new MemoryPersistence());

        MqttConnectOptions options = new MqttConnectOptions();
        options.setCleanSession(true);
        options.setAutomaticReconnect(true);
        options.setConnectionTimeout(10);

        // 🔑 ТУТ ВАЖНО — логин и пароль
        options.setUserName(properties.getUsername());
        options.setPassword(properties.getPassword().toCharArray());

        client.connect(options);

        return client;
    }

}

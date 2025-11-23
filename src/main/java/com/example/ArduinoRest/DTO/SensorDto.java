package com.example.ArduinoRest.DTO;

import lombok.Data;

import java.math.BigDecimal;

@Data
public class SensorDto {
    private BigDecimal temperature;
    private BigDecimal humidity;
}

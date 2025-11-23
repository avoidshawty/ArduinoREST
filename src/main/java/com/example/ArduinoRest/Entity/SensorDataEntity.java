package com.example.ArduinoRest.Entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "data_from_sensor")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SensorDataEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private BigDecimal temperature;

    private BigDecimal humidity;

    private LocalDateTime time;
}

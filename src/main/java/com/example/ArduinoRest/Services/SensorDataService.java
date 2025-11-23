package com.example.ArduinoRest.Services;

import com.example.ArduinoRest.DTO.SensorDto;
import com.example.ArduinoRest.Entity.SensorDataEntity;
import com.example.ArduinoRest.Repository.SensorDataRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class SensorDataService {

    private final SensorDataRepository repository;

    public void save(SensorDto dto) {
        SensorDataEntity entity = SensorDataEntity.builder()
                .temperature(dto.getTemperature())
                .humidity(dto.getHumidity())
                .time(LocalDateTime.now())
                .build();

        repository.save(entity);
    }

    public List<SensorDataEntity> findAll() {
        return repository.findAll();
    }

    public SensorDataEntity findLatest() {
        return repository.findFirstByOrderByIdDesc();
    }

    public void deleteAll() {
        repository.deleteAll();
    }
}


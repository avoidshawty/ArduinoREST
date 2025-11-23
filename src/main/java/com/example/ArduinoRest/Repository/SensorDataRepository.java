package com.example.ArduinoRest.Repository;

import com.example.ArduinoRest.Entity.SensorDataEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface SensorDataRepository extends JpaRepository<SensorDataEntity, Long> {
    SensorDataEntity findFirstByOrderByIdDesc();
}


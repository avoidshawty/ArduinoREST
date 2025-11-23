package com.example.ArduinoRest.Controllers;

import com.example.ArduinoRest.Entity.SensorDataEntity;
import com.example.ArduinoRest.Services.SensorDataService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/sensors")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:8080"}) // Добавьте это
public class ArduinoController {

    private final SensorDataService sensorDataService;

    // GET /api/sensors - вернуть все записи
    @GetMapping
    public ResponseEntity<List<SensorDataEntity>> getAll() {
        List<SensorDataEntity> list = sensorDataService.findAll();
        return ResponseEntity.ok(list);
    }

    // GET /api/sensors/latest - вернуть последнее измерение
    @GetMapping("/latest")
    public ResponseEntity<SensorDataEntity> getLatest() {
        SensorDataEntity latest = sensorDataService.findLatest();
        if (latest == null) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.ok(latest);
    }

    // DELETE /api/sensors - очистить таблицу
    @DeleteMapping
    public ResponseEntity<Void> deleteAll() {
        sensorDataService.deleteAll();
        return ResponseEntity.ok().build();
    }

    // Для quick ping/debug (можно оставить)
    @GetMapping("/ping")
    public String ping() {
        return "ok";
    }
}

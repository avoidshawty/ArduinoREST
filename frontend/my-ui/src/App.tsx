import React, { useEffect, useState, useRef } from "react";
import { Line } from "react-chartjs-2";
import {
    Chart as ChartJS,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    CategoryScale,
    Title
} from "chart.js";
import { format } from 'date-fns';

// Регистрируем только необходимые компоненты
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
    Title
);

// Типы
type SensorDto = {
    id?: number;
    temperature: number;
    humidity: number;
    time: string; // ISO string
};

const API_BASE = "/api/sensors";
const LOGO_URL = "icon1.svg";

const App: React.FC = () => {
    const [latest, setLatest] = useState<SensorDto | null>(null);
    const [all, setAll] = useState<SensorDto[]>([]);
    const [loading, setLoading] = useState(false);
    const [showAll, setShowAll] = useState(true);
    const chartRef = useRef<any>(null);

    const fetchLatest = async () => {
        try {
            const res = await fetch(`${API_BASE}/latest`);
            if (res.status === 204) {
                setLatest(null);
                return;
            }
            const data = await res.json();
            setLatest(data);
        } catch (e) {
            console.error("fetchLatest error", e);
        }
    };

    const fetchAll = async () => {
        setLoading(true);
        try {
            const res = await fetch(API_BASE);
            const data = await res.json();
            // сортируем по времени (новые сверху)
            data.sort((a: SensorDto, b: SensorDto) => new Date(b.time).getTime() - new Date(a.time).getTime());
            setAll(data);
        } catch (e) {
            console.error("fetchAll error", e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLatest();
        fetchAll(); // Загружаем все данные сразу
        // обновлять latest каждые 5 секунд
        const t = setInterval(fetchLatest, 5000);
        return () => clearInterval(t);
    }, []);

    useEffect(() => {
        if (showAll) {
            fetchAll();
        }
    }, [showAll]);

    const handleClear = async () => {
        if (!confirm("Вы точно хотите очистить базу?")) return;
        try {
            const res = await fetch(API_BASE, { method: "DELETE" });
            if (res.ok) {
                setAll([]);
                setLatest(null);
                alert("База очищена");
            } else {
                alert("Ошибка при очистке");
            }
        } catch (e) {
            console.error("clear error", e);
            alert("Ошибка при очистке (см. консоль)");
        }
    };

    // Готовим данные для графика
    const chartData = {
        labels: all.slice().reverse().map(a => format(new Date(a.time), "HH:mm")),
        datasets: [
            {
                label: "Температура, °C",
                data: all.slice().reverse().map(a => a.temperature),
                borderColor: 'rgb(75, 192, 192)',
                backgroundColor: 'rgba(75, 192, 192, 0.2)',
                tension: 0.2,
                fill: true,
                borderWidth: 2,
                pointRadius: 2,
            }
        ]
    };

    const chartOptions: any = {
        maintainAspectRatio: false,
        responsive: true,
        scales: {
            x: {
                title: {
                    display: true,
                    text: 'Время'
                },
                ticks: {
                    maxRotation: 45,
                    minRotation: 45
                }
            },
            y: {
                beginAtZero: false,
                title: {
                    display: true,
                    text: 'Температура (°C)'
                }
            }
        },
        plugins: {
            legend: {
                display: true,
                position: 'top' as const
            },
            tooltip: {
                callbacks: {
                    label: function(context: any) {
                        return `${context.parsed.y} °C`;
                    }
                }
            }
        }
    };

    // Адаптивные стили
    const styles = {
        app: {
            fontFamily: "'Segoe UI', Roboto, Arial, sans-serif",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            minHeight: "100vh",
            padding: "16px",
            color: "#111827",
            width: "100vw",
            boxSizing: "border-box" as const,
            overflowX: "hidden" as const
        } as React.CSSProperties,

        container: {
            display: "grid",
            gridTemplateColumns: "minmax(250px, 1fr) minmax(400px, 2fr) minmax(200px, 1fr)",
            gridTemplateRows: "auto 1fr",
            gap: "16px",
            width: "100%",
            height: "calc(100vh - 32px)",
            margin: "0 auto",
            boxSizing: "border-box" as const,
            minHeight: "500px"
        } as React.CSSProperties,

        header: {
            gridColumn: "1 / -1",
            display: "flex",
            alignItems: "center",
            gap: "12px",
            background: "rgba(255, 255, 255, 0.95)",
            padding: "16px 20px",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            width: "100%",
            boxSizing: "border-box" as const,
            flexShrink: 0
        } as React.CSSProperties,

        logo: {
            width: 40,
            height: 40,
            borderRadius: "8px",
            objectFit: "cover" as const
        } as React.CSSProperties,

        // Общие стили для панелей
        panel: {
            background: "rgba(255, 255, 255, 0.95)",
            borderRadius: "12px",
            padding: "16px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column" as const,
            gap: "12px",
            width: "100%",
            boxSizing: "border-box" as const,
            height: "100%",
            minHeight: "0",
            overflow: "hidden"
        } as React.CSSProperties,

        // Левая колонка - текущая температура
        currentTemp: {
            textAlign: "center" as const,
            flex: "0 0 auto"
        } as React.CSSProperties,

        tempBig: {
            fontSize: "2.5rem",
            fontWeight: 700,
            color: "#0F172A",
            margin: "8px 0",
            lineHeight: 1.1
        } as React.CSSProperties,

        humidity: {
            fontSize: "1.1rem",
            color: "#6B7280",
            margin: "8px 0"
        } as React.CSSProperties,

        time: {
            fontSize: "0.85rem",
            color: "#9CA3AF"
        } as React.CSSProperties,

        controls: {
            display: "flex",
            flexDirection: "column" as const,
            gap: "8px",
            marginTop: "auto",
            flex: "0 0 auto"
        } as React.CSSProperties,

        // Кнопки
        btn: {
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            border: "none",
            padding: "10px 12px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.85rem",
            fontWeight: 600,
            transition: "all 0.3s ease",
            width: "100%",
            flexShrink: 0
        } as React.CSSProperties,

        btnOutline: {
            background: "transparent",
            color: "#667eea",
            border: "2px solid #667eea",
            padding: "10px 12px",
            borderRadius: "8px",
            cursor: "pointer",
            fontSize: "0.85rem",
            fontWeight: 600,
            transition: "all 0.3s ease",
            width: "100%",
            flexShrink: 0
        } as React.CSSProperties,

        // Центральная колонка - график
        chartBox: {
            flex: 1,
            minHeight: "200px",
            width: "100%",
            position: "relative" as const
        } as React.CSSProperties,

        // Правая колонка - таблица
        tableContainer: {
            flex: 1,
            overflow: "auto",
            width: "100%",
            minHeight: "150px"
        } as React.CSSProperties,

        table: {
            width: "100%",
            borderCollapse: "collapse" as const,
            fontSize: "0.8rem"
        } as React.CSSProperties,

        tableHeader: {
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            position: "sticky" as const,
            top: 0
        } as React.CSSProperties,

        tableRow: {
            borderBottom: "1px solid #E5E7EB"
        } as React.CSSProperties,

        tableCell: {
            padding: "8px 6px",
            textAlign: "left" as const,
            whiteSpace: "nowrap" as const
        } as React.CSSProperties,

        // Вспомогательные стили
        smallMuted: {
            color: "#6B7280",
            fontSize: "0.8rem"
        } as React.CSSProperties,

        sectionTitle: {
            fontSize: "1rem",
            fontWeight: 700,
            margin: "0 0 12px 0",
            color: "#0F172A",
            flex: "0 0 auto"
        } as React.CSSProperties,

        stats: {
            display: "flex",
            flexDirection: "column" as const,
            gap: "4px",
            marginTop: "8px"
        } as React.CSSProperties
    };

    // Стили с медиа-запросами для адаптивности
    const responsiveStyles = `
        * {
            box-sizing: border-box;
        }
        
        .btn-hover:hover {
            transform: translateY(-1px);
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        }
        
        .table-row-hover:hover {
            background-color: #F9FAFB;
        }
        
        /* Адаптивность для средних экранов */
        @media (max-width: 1024px) {
            .app-container {
                padding: 12px !important;
            }
            
            .main-container {
                grid-template-columns: minmax(220px, 1fr) minmax(300px, 1.5fr) minmax(180px, 1fr) !important;
                gap: 12px !important;
            }
            
            .panel {
                padding: 14px !important;
            }
            
            .temp-big {
                font-size: 2rem !important;
            }
        }
        
        /* Адаптивность для маленьких экранов */
        @media (max-width: 768px) {
            .main-container {
                grid-template-columns: 1fr !important;
                grid-template-rows: auto auto auto auto !important;
                height: auto !important;
                min-height: 100vh !important;
            }
            
            .header {
                grid-column: 1 !important;
            }
            
            .left-panel {
                grid-column: 1 !important;
                grid-row: 2 !important;
                height: auto !important;
            }
            
            .center-panel {
                grid-column: 1 !important;
                grid-row: 3 !important;
                height: 400px !important;
            }
            
            .right-panel {
                grid-column: 1 !important;
                grid-row: 4 !important;
                height: 300px !important;
            }
        }
        
        /* Для очень маленьких экранов */
        @media (max-width: 480px) {
            .app-container {
                padding: 8px !important;
            }
            
            .panel {
                padding: 12px !important;
            }
            
            .header {
                padding: 12px !important;
            }
            
            .temp-big {
                font-size: 1.8rem !important;
            }
        }
    `;

    return (
        <div style={styles.app} className="app-container">
            <style>{responsiveStyles}</style>

            <div style={styles.container} className="main-container">
                {/* Шапка */}
                <div style={styles.header} className="header">
                    <img src={LOGO_URL} alt="logo" style={styles.logo} />
                    <div>
                        <div style={{ fontSize: "1.25rem", fontWeight: 700 }}>
                            Arduino Sensor Dashboard
                        </div>
                        <div style={styles.smallMuted}>Мониторинг температуры и влажности в реальном времени</div>
                    </div>
                </div>

                {/* Левая колонка - текущая температура и управление */}
                <div style={styles.panel} className="left-panel">
                    <div style={styles.currentTemp}>
                        <div style={styles.smallMuted}>Текущая температура</div>
                        <div style={styles.tempBig} className="temp-big">
                            {latest ? `${latest.temperature.toFixed(1)}°C` : "—"}
                        </div>
                        <div style={styles.humidity}>
                            Влажность: {latest ? `${latest.humidity.toFixed(0)}%` : "—"}
                        </div>
                        {latest && (
                            <div style={styles.time}>
                                {format(new Date(latest.time), "HH:mm:ss")}
                            </div>
                        )}
                    </div>

                    <div style={styles.controls}>
                        <button
                            style={styles.btn}
                            className="btn-hover"
                            onClick={() => {
                                setShowAll(prev => !prev);
                                if (!showAll) fetchAll();
                            }}
                        >
                            {showAll ? "🔄 Обновить" : "📊 Показать"}
                        </button>
                        <button
                            style={styles.btnOutline}
                            className="btn-hover"
                            onClick={handleClear}
                        >
                            🗑️ Очистить базу
                        </button>
                        <div style={styles.stats}>
                            <div style={styles.smallMuted}>Источник: MQTT / PostgreSQL</div>
                            <div style={styles.smallMuted}>Автообновление: 5 сек</div>
                            <div style={styles.smallMuted}>Записей: {all.length}</div>
                        </div>
                    </div>
                </div>

                {/* Центральная колонка - график */}
                <div style={styles.panel} className="center-panel">
                    <h3 style={styles.sectionTitle}>График температуры</h3>
                    <div style={styles.chartBox}>
                        <Line
                            ref={chartRef}
                            data={chartData}
                            options={chartOptions}
                        />
                    </div>
                </div>

                {/* Правая колонка - таблица всех данных */}
                <div style={styles.panel} className="right-panel">
                    <h3 style={styles.sectionTitle}>
                        Последние ({all.length})
                    </h3>
                    <div style={styles.tableContainer}>
                        {loading ? (
                            <div style={{ textAlign: 'center', padding: '20px' }}>Загрузка...</div>
                        ) : (
                            <table style={styles.table}>
                                <thead>
                                <tr style={styles.tableHeader}>
                                    <th style={{ ...styles.tableCell, borderTopLeftRadius: '6px' }}>Время</th>
                                    <th style={styles.tableCell}>°C</th>
                                    <th style={{ ...styles.tableCell, borderTopRightRadius: '6px' }}>Вл.%</th>
                                </tr>
                                </thead>
                                <tbody>
                                {all.slice(0, 12).map((row, index) => (
                                    <tr key={row.id || index} style={styles.tableRow} className="table-row-hover">
                                        <td style={styles.tableCell}>
                                            {format(new Date(row.time), "HH:mm")}
                                        </td>
                                        <td style={styles.tableCell}>
                                            {row.temperature.toFixed(1)}
                                        </td>
                                        <td style={styles.tableCell}>
                                            {row.humidity.toFixed(0)}
                                        </td>
                                    </tr>
                                ))}
                                {all.length === 0 && (
                                    <tr>
                                        <td colSpan={3} style={{ ...styles.tableCell, textAlign: 'center', padding: '20px' }}>
                                            Нет данных
                                        </td>
                                    </tr>
                                )}
                                </tbody>
                            </table>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default App;
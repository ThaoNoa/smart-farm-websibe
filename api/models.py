from db import get_connection

def get_current_weather():
    conn = get_connection()
    if not conn:
        return None
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM current_weather ORDER BY timestamp DESC LIMIT 1;")
    row = cursor.fetchone()
    conn.close()
    return row

def get_forecast_daily():
    conn = get_connection()
    if not conn:
        return []
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM daily_forecasts ORDER BY date ASC;")
    rows = cursor.fetchall()
    conn.close()
    return rows

def get_forecast_hourly():
    conn = get_connection()
    if not conn:
        return []
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM hourly_forecasts ORDER BY timestamp ASC;")
    rows = cursor.fetchall()
    conn.close()
    return rows

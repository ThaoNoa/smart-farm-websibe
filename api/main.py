from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from db import get_connection   # 🔥 import kết nối DB

# ==== Khởi tạo FastAPI ====
app = FastAPI()

# ==== Cấu hình CORS ====
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # Có thể giới hạn nếu cần
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ==== Schema request từ frontend ====
class ActionRequest(BaseModel):
    module: str
    action: str


# ==== API nhận action từ frontend ====
@app.post("/action")
async def do_action(req: ActionRequest):
    print(f"[API] {req.module} - {req.action}")  # log ra console backend

    conn = get_connection()
    if not conn:
        return {"error": "DB connection failed"}
    try:
        cursor = conn.cursor(dictionary=True)

        # Cập nhật farm_state
        cursor.execute("""
            UPDATE farm_state
            SET action = %s, updated_at = NOW()
            WHERE module = %s
        """, (req.action, req.module))

        # Nếu chưa có record cho module đó thì insert
        if cursor.rowcount == 0:
            cursor.execute("""
                INSERT INTO farm_state (module, action)
                VALUES (%s, %s)
            """, (req.module, req.action))

        conn.commit()
        return {"status": "ok", "module": req.module, "action": req.action}
    except Exception as e:
        return {"error": str(e)}
    finally:
        conn.close()


# ==== API lấy toàn bộ trạng thái farm ====
@app.get("/state")
async def get_state():
    conn = get_connection()
    if not conn:
        return {"error": "DB connection failed"}
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM farm_state")
        rows = cursor.fetchall()
        return {"farm_state": rows}
    except Exception as e:
        return {"error": str(e)}
    finally:
        conn.close()


# ==== API lấy thời tiết hiện tại ====
@app.get("/weather/current")
async def get_current_weather():
    conn = get_connection()
    if not conn:
        return {"error": "DB connection failed"}
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM current_weather ORDER BY updated_at DESC LIMIT 1")
        row = cursor.fetchone()
        if not row:
            return {"message": "No current weather data"}
        return {"current_weather": row}   # ✅ bọc trong current_weather
    except Exception as e:
        return {"error": str(e)}
    finally:
        conn.close()


# ==== API lấy dự báo ngày (7 ngày tới) ====
@app.get("/weather/daily")
async def get_daily_forecasts():
    conn = get_connection()
    if not conn:
        return {"error": "DB connection failed"}
    try:
        cursor = conn.cursor(dictionary=True)
        cursor.execute("SELECT * FROM daily_forecasts ORDER BY forecast_date ASC LIMIT 7")
        rows = cursor.fetchall()
        return {"daily_forecasts": rows}   # ✅ bọc trong daily_forecasts
    except Exception as e:
        return {"error": str(e)}
    finally:
        conn.close()


# ==== API lấy dự báo chi tiết theo giờ cho 1 ngày ====
@app.get("/weather/hourly/{date}")
async def get_hourly_forecasts(date: str):
    """
    Truyền date theo format YYYY-MM-DD (ví dụ: 2025-09-26)
    """
    conn = get_connection()
    if not conn:
        return {"error": "DB connection failed"}
    try:
        cursor = conn.cursor(dictionary=True)
        query = """
            SELECT h.* 
            FROM hourly_forecasts h
            JOIN daily_forecasts d ON h.daily_forecast_id = d.id
            WHERE d.forecast_date = %s
            ORDER BY h.forecast_time ASC
        """
        cursor.execute(query, (date,))
        rows = cursor.fetchall()
        if not rows:
            return {"message": f"No hourly forecast for {date}"}
        return {"hourly_forecasts": rows}   # ✅ bọc trong hourly_forecasts
    except Exception as e:
        return {"error": str(e)}
    finally:
        conn.close()


# ==== Test route ====
@app.get("/")
async def root():
    return {"message": "Smart Farm API is running 🚜"}

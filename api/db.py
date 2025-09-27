# api/db.py
import os
import mysql.connector
from mysql.connector import Error

def get_connection():
    try:
        conn = mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            port=int(os.getenv('DB_PORT', '3306')),
            user=os.getenv('DB_USER', 'smartfarm'),
            password=os.getenv('DB_PASSWORD', 'farm123'),
            database=os.getenv('DB_NAME', 'weather_db')
        )
        if conn.is_connected():
            print("[DB] Connected successfully!")
        return conn
    except Error as e:
        print(f"[DB] Connection error: {e}")
        return None

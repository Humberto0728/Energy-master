import mysql.connector

try:
    conn = mysql.connector.connect(
        host="localhost",      
        user="tu_usuario",           
        password='tu_contraseña_segura',
        database="energy_data" 
    )
    if conn.is_connected():
        print("✅ Conexión exitosa a MySQL!")
    conn.close()
except mysql.connector.Error as err:
    print(f"❌ Error al conectar: {err}")

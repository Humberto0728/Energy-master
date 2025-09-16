import mysql.connector
import pandas as pd

def main():
    
    conn = mysql.connector.connect(
        host="localhost",        
        user="tu_usuario",             
        password="tu_contraseña_segura",  
        database="energy_data"   
    )

    
    query = "SELECT * FROM consumos"
    df = pd.read_sql(query, conn)

    
    df["fecha"] = pd.to_datetime(df["fecha"])

    
    df["periodo"] = df["fecha"].dt.to_period("M").astype(str)

    
    agg = (df.groupby(["periodo", "fuente", "ubicacion"], as_index=False)
             .agg(total_consumo_kwh=("consumo_kwh", "sum"),
                  registros=("consumo_kwh", "count")))

    
    agg.to_csv("reporte_consumo_mensual.csv", index=False)
    print("✅ Reporte generado: reporte_consumo_mensual.csv")

    conn.close()

if __name__ == "__main__":
    main()

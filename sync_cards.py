import json
import os
import pandas as pd

# Configuración
EXCEL_PATH = r"C:\Users\ASDRUBAL\Desktop\CARTAS-LISTAOFICIAL.xlsx"
JSON_PATH = "cards.json"

def sync():
    if not os.path.exists(EXCEL_PATH):
        print(f"Error: No se encontró el archivo Excel en {EXCEL_PATH}")
        return

    print(f"Leyendo {EXCEL_PATH}...")
    try:
        # Intentar leer el Excel
        df = pd.read_excel(EXCEL_PATH)
        
        # Mapeo de columnas (Ajustar según la estructura real del Excel si cambia)
        # Se asume que las columnas se llaman: ID, Nombre, ATK, DEF, Tipo, Imagen, Descripción
        cards = {}
        for _, row in df.iterrows():
            card_id = str(row.get('ID', '')).strip()
            if not card_id or card_id == 'nan': continue
            
            cards[card_id] = {
                "id": card_id,
                "name": str(row.get('Nombre', 'Sin Nombre')).strip(),
                "atk": str(row.get('ATK', '0')).strip(),
                "type": str(row.get('Tipo', 'Monster')).strip(),
                "def": str(row.get('DEF', '0')).strip(),
                "img": str(row.get('Imagen', f"assets/img/equipo_{'gaby' if 'GM' in card_id else 'alfonso'}/{card_id}.png")).strip(),
                "desc": str(row.get('Descripción', 'N/A')).strip()
            }
        
        with open(JSON_PATH, 'w', encoding='utf-8') as f:
            json.dump(cards, f, indent=4, ensure_ascii=False)
            
        print(f"Sincronización exitosa. {len(cards)} cartas procesadas.")
        
    except Exception as e:
        print(f"Error durante la sincronización: {e}")
        print("\nTIP: Asegúrate de tener instaladas las librerías necesarias:")
        print("pip install pandas openpyxl")

if __name__ == "__main__":
    sync()

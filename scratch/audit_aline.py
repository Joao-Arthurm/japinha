import json
import os

def audit_models():
    file_path = r'c:\Users\dellv\.gemini\antigravity\playground\07 - OF\src\data\models.json'
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}")
        return

    with open(file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    found = False
    for model in data:
        # Procurar por aline (case insensitive)
        username = model.get('username', '').lower()
        if 'aline' in username:
            found = True
            print(f"--- Model Found: {model.get('username')} ---")
            chat_config = model.get('chatConfig', {})
            audio = chat_config.get('audioMedia', '')
            
            if audio:
                print(f"Audio detected (starts with): {audio[:50]}...")
            else:
                print("No audioMedia found in chatConfig.")
            
            # Verificar se tem audio em outro lugar
            if 'audioMedia' in model:
                print(f"Global audioMedia detected (starts with): {model['audioMedia'][:50]}...")

    if not found:
        print("Model 'aline' not found in JSON.")

if __name__ == "__main__":
    audit_models()

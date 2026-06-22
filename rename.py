import re

def replace_in_file(filepath):
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. HTML logo replacements with exact markup
    content = content.replace('CINE<span>VAULT</span>', 'PHIM<span>HAY</span>')
    content = content.replace('CINE<span style="color:#fff">VAULT</span>', 'PHIM<span style="color:#fff">HAY</span>')
    
    # 2. Case-insensitive replacements for CineVault -> PhimHay
    content = re.sub(r'CineVault', 'PhimHay', content, flags=re.IGNORECASE)
    
    # 3. Capitalized CINEVAULT -> PHIMHAY
    content = re.sub(r'CINEVAULT', 'PHIMHAY', content)

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"Successfully updated {filepath}")

try:
    replace_in_file('index.html')
    replace_in_file('app.js')
    replace_in_file('styles.css')
    replace_in_file('server.ps1')
except Exception as e:
    print(f"Error during rename operation: {e}")

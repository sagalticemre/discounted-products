import json
import re

def process_products():
    print("Reading a101_products.json...")
    try:
        with open('a101_products.json', 'r', encoding='utf-8') as f:
            data = json.load(f)
    except FileNotFoundError:
        print("Error: a101_products.json not found!")
        return
    except json.JSONDecodeError:
        print("Error: Invalid JSON in a101_products.json")
        return

    products = []
    if 'results' in data:
        items = data['results']
    else:
        # Sometimes API returns array directly or different structure
        print("Warning: 'results' key not found, checking if root is list")
        items = data if isinstance(data, list) else []

    print(f"Found {len(items)} items in JSON")

    for item in items:
        try:
            attrs = item.get('attributes', {})
            price = item.get('price', {})
            images = item.get('images', [])

            # Find product image
            img_url = ""
            for img in images:
                if img.get('imageType') == 'product':
                    img_url = img.get('url', '')
                    break
            if not img_url and images:
                 img_url = images[-1].get('url', '') # Fallback

            # Resize image to larger size if possible
            if img_url:
                img_url = img_url.replace('_256x256', '_550x550')

            # Extract category (use the first one as primary)
            category = "Diğer"
            categories = item.get('categories', [])
            if categories:
                category = categories[0].get('name', 'Diğer')

            product = {
                "name": attrs.get('name', 'Bilinmeyen Ürün'),
                "category": category,
                "discountPercent": price.get('discountRate', 0),
                "originalPrice": price.get('normalStr', '0').replace('₺', '').strip(),
                "currentPrice": price.get('discountedStr', '0').replace('₺', '').strip(),
                "image": img_url
            }
            products.append(product)
        except Exception as e:
            print(f"Skipping item due to error: {e}")

    # Process CarrefourSA products
    print("Reading carrefoursa_products.json...")
    try:
        with open('carrefoursa_products.json', 'r', encoding='utf-8') as f:
            carrefour_data = json.load(f)
            # Carrefour data is already in correct format from scraper
            products.extend(carrefour_data)
            print(f"Added {len(carrefour_data)} CarrefourSA products")
    except FileNotFoundError:
        print("Warning: carrefoursa_products.json not found!")
    except json.JSONDecodeError:
        print("Error: Invalid JSON in carrefoursa_products.json")

    # Process Migros products
    print("Reading migros_products.json...")
    try:
        with open('migros_products.json', 'r', encoding='utf-8') as f:
            migros_data = json.load(f)
            products.extend(migros_data)
            print(f"Added {len(migros_data)} Migros products")
    except FileNotFoundError:
        print("Warning: migros_products.json not found!")
    except json.JSONDecodeError:
        print("Error: Invalid JSON in migros_products.json")

    print(f"Total processed {len(products)} products")

    # Update app.js
    print("Updating app.js...")
    try:
        with open('app.js', 'r', encoding='utf-8') as f:
            js_content = f.read()
        
        # Regex to replace a101Products array
        # Pattern looks for a101Products = [ ... ];
        # We need to be careful with nested brackets, but since the structure is simple usually
        # we can match until the semicolon or just replace the known variable init
        
        # Safer approach: Find start and matching end bracket
        start_marker = "let a101Products = ["
        start_idx = js_content.find(start_marker)
        
        if start_idx != -1:
            # Find the end of the array assignment
            # Simple heuristic: find the first semicolon after start
            # But array might contain objects with strings containing semicolons (unlikely here but possible)
            # Better: count brackets
            
            bracket_count = 0
            end_idx = -1
            found_start_bracket = False
            
            for i in range(start_idx, len(js_content)):
                char = js_content[i]
                if char == '[':
                    bracket_count += 1
                    found_start_bracket = True
                elif char == ']':
                    bracket_count -= 1
                    if found_start_bracket and bracket_count == 0:
                        end_idx = i + 1 # Include the closing bracket
                        break
            
            if end_idx != -1:
                # Check for semicolon after
                if end_idx < len(js_content) and js_content[end_idx] == ';':
                    end_idx += 1
                
                new_array_json = json.dumps(products, indent=4, ensure_ascii=False)
                new_assignment = f"let a101Products = {new_array_json};"
                
                new_js_content = js_content[:start_idx] + new_assignment + js_content[end_idx:]
                
                with open('app.js', 'w', encoding='utf-8') as f:
                    f.write(new_js_content)
                print("Successfully updated app.js")
            else:
                 print("Error: Could not find closing bracket for a101Products")
        else:
            print("Error: Could not find 'let a101Products = [' in app.js")

    except FileNotFoundError:
        print("Error: app.js not found")

if __name__ == "__main__":
    process_products()

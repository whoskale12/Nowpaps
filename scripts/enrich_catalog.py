#!/usr/bin/env python3
"""
Enrich catalog.json with dummy titles and prices for products missing them.
Run once to populate catalog for Next.js migration.
"""

import json
import random
from pathlib import Path

PROJECT_ROOT = Path(__file__).parent.parent
CATALOG_PATH = PROJECT_ROOT / 'data' / 'catalog.json'

# Product name templates based on category (inferred from images/description)
PRODUCT_TEMPLATES = [
    ("{material} {type}", ["Cotton", "Canvas", "Nylon", "Polyester", "Wool", "Fleece", "Denim", "Technical Fabric"]),
    ("{adjective} {type}", ["Premium", "Essential", "Classic", "Signature", "Limited", "Core", "Pro", "Ultra"]),
    ("{brand} {type}", ["NOWPAPS", "Warehouse", "Studio", "Collection"]),
]

TYPE_VARIANTS = {
    'jacket': ['Jacket', 'Bomber', 'Coat', 'Parka', 'Anorak', 'Shell', 'Blazer'],
    'pants': ['Pants', 'Trousers', 'Cargo Pants', 'Joggers', 'Track Pants', 'Shorts'],
    'top': ['T-Shirt', 'Longsleeve', 'Hoodie', 'Sweatshirt', 'Knit', 'Shirt', 'Top'],
    'accessory': ['Hat', 'Cap', 'Beanie', 'Bag', 'Backpack', 'Socks', 'Gloves'],
    'footwear': ['Sneakers', 'Boots', 'Sandals', 'Loafers'],
}

# Prices in pence (£X.XX * 100)
PRICE_RANGES = {
    'jacket': (8000, 45000),      # £80 - £450
    'pants': (6000, 25000),       # £60 - £250
    'top': (4000, 18000),         # £40 - £180
    'accessory': (2000, 8000),    # £20 - £80
    'footwear': (10000, 35000),   # £100 - £350
}

def infer_category(product):
    """Infer product category from description, images, or slug."""
    text = ' '.join([
        product.get('title', ''),
        product.get('description', ''),
        product.get('slug', ''),
        ' '.join(product.get('images', [])),
    ]).lower()

    # Check for explicit mentions
    if any(kw in text for kw in ['jacket', 'bomber', 'coat', 'parka', 'anorak', 'shell', 'blazer', 'varsity', 'flying']):
        return 'jacket'
    if any(kw in text for kw in ['pants', 'trousers', 'cargo', 'joggers', 'track', 'shorts', 'bottom']):
        return 'pants'
    if any(kw in text for kw in ['t-shirt', 'tee', 'longsleeve', 'hoodie', 'sweatshirt', 'knit', 'shirt', 'top', 'crew', 'polo']):
        return 'top'
    if any(kw in text for kw in ['hat', 'cap', 'beanie', 'bag', 'backpack', 'socks', 'gloves', 'accessory', 'belt']):
        return 'accessory'
    if any(kw in text for kw in ['sneaker', 'boot', 'sandal', 'loafer', 'footwear', 'shoe']):
        return 'footwear'

    # Default based on image path
    for img in product.get('images', []):
        if 'jacket' in img.lower() or 'bomber' in img.lower() or 'coat' in img.lower():
            return 'jacket'
        if 'pants' in img.lower() or 'trouser' in img.lower():
            return 'pants'
        if 'shirt' in img.lower() or 'tee' in img.lower() or 'hoodie' in img.lower():
            return 'top'

    # Random fallback
    return random.choice(list(PRICE_RANGES.keys()))

def generate_title(product, category):
    """Generate a realistic product title."""
    slug = product.get('slug', '').lower()
    
    # If slug has meaningful words, use them
    if slug and slug not in ['dd8l1f_e93h', 'dd8lvate0qy', 'dd8lqdekwjc', 'dd8ljx2kzwl', 
                              'dd8lrn5kzoz', 'dd8llzhe1x6', 'dd8lhkxe3df', 'dd8k9ese6n8',
                              'dd8kr1lk2f9', 'dd8kmcwkxs7', 'dd8kgrxk5ss', 'dd8kzt9e8me',
                              'dazvm1ue1iv', 'dazvo3se9nu', 'dazujubk9l3', 'dwqi6z6e1i0',
                              'dwqi2ate-tr', 'dwqiwuxk4b', 'dwqinjbk3za', 'dwqiiksk0vq',
                              'dwqixuzk3t4', 'dvllon4k_mv', 'dvllfydkygm', 'dvlkpd4k78j',
                              'dvlkicce80h', 'dvlj_o3kyo1', 'dvlj02pe4v5', 'dvljv2gk7ng',
                              'dvljrq8k93r', 'dvlg0umk0jr']:
        # Try to extract words from slug
        words = slug.replace('-', ' ').replace('_', ' ').split()
        meaningful = [w for w in words if len(w) > 2 and w not in ['nowpaps', 'warehouse', 'product']]
        if meaningful:
            return ' '.join(w.capitalize() for w in meaningful[:3])
    
    # Generate from templates
    type_options = TYPE_VARIANTS.get(category, ['Item'])
    type_choice = random.choice(type_options)
    material = random.choice(['Cotton', 'Canvas', 'Nylon', 'Polyester', 'Wool', 'Fleece', 'Denim', 'Technical'])
    adjective = random.choice(['Premium', 'Essential', 'Classic', 'Signature', 'Limited', 'Core', 'Pro'])
    brand = random.choice(['NOWPAPS', 'Warehouse', 'Studio'])
    
    patterns = [
        f"{material} {type_choice}",
        f"{adjective} {type_choice}",
        f"{brand} {type_choice}",
        f"{adjective} {material} {type_choice}",
    ]
    return random.choice(patterns)

def generate_price(category):
    """Generate a realistic price in pence."""
    min_p, max_p = PRICE_RANGES[category]
    # Round to nice numbers
    price = random.randint(min_p, max_p)
    # Round to nearest 100 (£1) or 500 (£5)
    price = round(price / 100) * 100
    return price

def enrich_catalog():
    with open(CATALOG_PATH, 'r', encoding='utf-8') as f:
        catalog = json.load(f)

    products = catalog.get('products', [])
    updated = 0

    for product in products:
        # Generate title if missing
        if not product.get('title') or not product['title'].strip():
            category = infer_category(product)
            product['title'] = generate_title(product, category)
            product['name'] = product['title']  # sync name field
            updated += 1

        # Generate price if missing
        if product.get('price') is None:
            category = infer_category(product)
            product['price'] = generate_price(category)
            updated += 1

    # Write back
    with open(CATALOG_PATH, 'w', encoding='utf-8') as f:
        json.dump(catalog, f, indent=2, ensure_ascii=False)

    print(f"Enriched {updated} fields across {len(products)} products")
    print(f"Catalog saved to {CATALOG_PATH}")

    # Summary
    no_title = sum(1 for p in products if not p.get('title'))
    no_price = sum(1 for p in products if p.get('price') is None)
    print(f"Remaining without title: {no_title}")
    print(f"Remaining without price: {no_price}")

if __name__ == '__main__':
    enrich_catalog()
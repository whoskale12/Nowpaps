#!/usr/bin/env python3
"""
IG Catalog Scraper / Generator
Reads downloaded Instagram posts from _ig_dump/nowpaps.warehouse/,
copies all post & carousel images to assets/images/ig/,
and generates data/catalog.json with local image paths.
"""

import json
import re
import shutil
from pathlib import Path

PROJECT_ROOT = Path(__file__).parent.parent
IG_DUMP = PROJECT_ROOT / '_ig_dump' / 'nowpaps.warehouse'
IMG_DEST = PROJECT_ROOT / 'assets' / 'images' / 'ig'
CATALOG_PATH = PROJECT_ROOT / 'data' / 'catalog.json'

BOILERPLATE_PATTERNS = [
    'purchase available',
    'doors open',
    'all pieces ready in store',
    'find us on maps',
    'contact in bio',
    'feel free to visit us',
    'now available',
    'see translation',
    'more posts from',
]


def slugify(text):
    text = text.lower()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[\s_-]+', '-', text)
    return text.strip('-')


def is_boilerplate(line):
    lower = line.lower()
    if any(p in lower for p in BOILERPLATE_PATTERNS):
        return True
    if line.startswith('#'):
        return True
    if re.match(r'^\d+[wd]$', line):
        return True
    return False


def parse_caption(caption_text):
    """
    Returns (title, description).
    If the caption only contains boilerplate (no product name), title is "".
    """
    if not caption_text:
        return '', ''

    lines = [line.strip() for line in caption_text.split('\n') if line.strip()]
    meaningful_lines = [line for line in lines if not is_boilerplate(line)]

    if not meaningful_lines:
        # No meaningful content — keep empty title, full text as description
        info_lines = [line for line in lines if not line.startswith('#')]
        return '', '\n'.join(info_lines)

    title = meaningful_lines[0]
    # Additional heuristic: if title looks like boilerplate sentence, clear it
    title_lower = title.lower()
    if any(phrase in title_lower for phrase in ['purchase available', 'doors open', 'all pieces', 'visit us']):
        return '', '\n'.join(meaningful_lines)
    
    rest = meaningful_lines[1:]
    description = '\n'.join(rest) if rest else ''
    return title, description


def build_catalog():
    if not IG_DUMP.exists():
        raise FileNotFoundError(f'Missing IG dump directory: {IG_DUMP}')

    IMG_DEST.mkdir(parents=True, exist_ok=True)
    for old_img in IMG_DEST.glob('*.jpg'):
        old_img.unlink()

    json_files = [
        f for f in IG_DUMP.glob('*.json')
        if not f.name.startswith('nowpaps.warehouse_')
    ]

    posts = []
    for json_file in json_files:
        with open(json_file, encoding='utf-8') as f:
            data = json.load(f)
        node = data.get('node', {})
        shortcode = node.get('shortcode') or node.get('code')
        if not shortcode:
            continue
        timestamp = node.get('taken_at_timestamp') or node.get('taken_at') or 0
        posts.append((timestamp, shortcode, node))

    # Sort newest first
    posts.sort(key=lambda item: item[0], reverse=True)

    used_slugs = set()
    products = []

    for timestamp, shortcode, node in posts:
        caption_edges = node.get('edge_media_to_caption', {}).get('edges', [])
        caption_text = caption_edges[0]['node']['text'] if caption_edges else ''

        title, description = parse_caption(caption_text)

        base_slug = slugify(title) if title else shortcode.lower()
        slug = base_slug
        if slug in used_slugs:
            slug = f'{base_slug}-{shortcode.lower()}'
        used_slugs.add(slug)

        src_files = []
        carousel = node.get('edge_sidecar_to_children', {}).get('edges', [])
        if carousel:
            for idx in range(1, len(carousel) + 1):
                candidate = IG_DUMP / f'{shortcode}_{idx}.jpg'
                if candidate.exists():
                    src_files.append(candidate)
        else:
            for pattern in [f'{shortcode}.jpg', f'{shortcode}_1.jpg']:
                candidate = IG_DUMP / pattern
                if candidate.exists():
                    src_files.append(candidate)
                    break

        if not src_files:
            src_files = sorted(IG_DUMP.glob(f'{shortcode}*.jpg'))

        if not src_files:
            print(f'Skip {shortcode}: no local image files found')
            continue

        images = []
        for idx, src in enumerate(src_files, 1):
            filename = f'{slug}-{idx}.jpg' if len(src_files) > 1 else f'{slug}.jpg'
            dest = IMG_DEST / filename
            shutil.copy2(src, dest)
            images.append(f'assets/images/ig/{filename}')

        caption_lower = caption_text.lower()
        availability = 'sold_out' if ('sold out' in caption_lower or 'out of stock' in caption_lower) else 'available'

        products.append({
            'slug': slug,
            'id': slug,
            'title': title,
            'name': title,
            'description': description,
            'images': images,
            'price': None,
            'availability': availability,
            'shortcode': shortcode,
            'timestamp': timestamp,
        })

    CATALOG_PATH.parent.mkdir(parents=True, exist_ok=True)
    with open(CATALOG_PATH, 'w', encoding='utf-8') as f:
        json.dump({'products': products}, f, indent=2, ensure_ascii=False)

    missing = [
        img_path
        for p in products
        for img_path in p['images']
        if not (PROJECT_ROOT / img_path).exists()
    ]

    named_count = sum(1 for p in products if p['title'])
    unnamed_count = len(products) - named_count
    total_images = sum(len(p['images']) for p in products)

    print(f'Generated {len(products)} products ({named_count} named, {unnamed_count} unnamed)')
    print(f'Total local images: {total_images} in {IMG_DEST}')
    print(f'Missing images: {len(missing)}')
    if missing:
        raise RuntimeError(f'Missing image files: {missing}')


if __name__ == '__main__':
    build_catalog()

"""Build the lightweight GLB portrait relief from the shipped WebP poster."""

import json
import math
import struct
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
POSTER = ROOT / "public/images/profile/hero-portrait.webp"
OUTPUT = ROOT / "public/models/shivam-relief.glb"
GRID = 48


def build():
    blob = bytearray()
    views = []
    accessors = []
    positions = []
    uv = []
    indices = []

    for row in range(GRID + 1):
        for column in range(GRID + 1):
            u, v = column / GRID, row / GRID
            x, y = u * 2 - 1, 1 - v * 2
            face = math.exp(-((x / .33) ** 2 + ((y - .41) / .36) ** 2))
            torso = math.exp(-((x / .71) ** 2 + ((y + .48) / .48) ** 2))
            z = .14 * face + .085 * torso
            positions.extend((x * (1 - z / 3.48), y * (1 - z / 3.48), z))
            uv.extend((u, v))

    for row in range(GRID):
        for column in range(GRID):
            top_left = row * (GRID + 1) + column
            bottom_left = top_left + GRID + 1
            indices.extend((top_left, bottom_left, top_left + 1,
                            top_left + 1, bottom_left, bottom_left + 1))

    def buffer_view(data, target=None):
        length = len(data)
        view = {"buffer": 0, "byteOffset": len(blob), "byteLength": length}
        if target:
            view["target"] = target
        views.append(view)
        blob.extend(data)
        blob.extend(bytes((-length) % 4))
        return len(views) - 1

    def accessor(values, dimensions, datatype, target, bounds=False):
        component = "f" if datatype == 5126 else "H"
        view = buffer_view(struct.pack(f"<{len(values)}{component}", *values), target)
        item = {
            "bufferView": view,
            "componentType": datatype,
            "count": len(values) // dimensions,
            "type": "SCALAR" if dimensions == 1 else f"VEC{dimensions}",
        }
        if bounds:
            item["min"] = [min(values[axis::dimensions]) for axis in range(dimensions)]
            item["max"] = [max(values[axis::dimensions]) for axis in range(dimensions)]
        accessors.append(item)
        return len(accessors) - 1

    position = accessor(positions, 3, 5126, 34962, bounds=True)
    texcoord = accessor(uv, 2, 5126, 34962)
    elements = accessor(indices, 1, 5123, 34963)
    poster_view = buffer_view(POSTER.read_bytes())
    extensions = ["EXT_texture_webp", "KHR_materials_unlit"]
    manifest = {
        "asset": {"version": "2.0", "generator": "withshivam portrait relief"},
        "extensionsUsed": extensions,
        "extensionsRequired": extensions,
        "scene": 0,
        "scenes": [{"nodes": [0]}],
        "nodes": [{"name": "Portrait relief (temporary model)", "mesh": 0}],
        "meshes": [{"primitives": [{
            "attributes": {"POSITION": position, "TEXCOORD_0": texcoord},
            "indices": elements,
            "material": 0,
        }]}],
        "materials": [{
            "doubleSided": True, "alphaMode": "BLEND",
            "extensions": {"KHR_materials_unlit": {}},
            "pbrMetallicRoughness": {"baseColorTexture": {"index": 0}},
        }],
        "textures": [{"extensions": {"EXT_texture_webp": {"source": 0}}}],
        "images": [{"bufferView": poster_view, "mimeType": "image/webp"}],
        "buffers": [{"byteLength": len(blob)}],
        "bufferViews": views,
        "accessors": accessors,
    }
    document = json.dumps(manifest, separators=(",", ":")).encode()
    document += b" " * ((-len(document)) % 4)
    header = struct.pack("<4sII", b"glTF", 2, 28 + len(document) + len(blob))
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_bytes(
        header + struct.pack("<I4s", len(document), b"JSON") + document
        + struct.pack("<I4s", len(blob), b"BIN\0") + blob
    )


if __name__ == "__main__":
    build()

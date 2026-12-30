#!/usr/bin/env python3
"""Convertit le modèle ichkil 0.3.0 (ONNX, licence MIT) au format lu par src/voc.js.

    pip install onnx numpy
    python3 tools/vocalisation.py model.onnx config.json site/voc/ichkil-0.3.bin

model.onnx et config.json : https://huggingface.co/ichkil/ichkil (révision v0.3.0).
Fichier produit : longueur de l'en-tête (uint32), en-tête JSON { t: [nom, type, forme, position], ids, lab }, tables.
Tables « q » : une échelle (float32) par ligne, puis les poids sur 8 bits ; tables « f » : float32.
"""
import hashlib
import json
import sys

import numpy as np
import onnx
from onnx import numpy_helper

SHA = '9779e1aca89cebc77a9b92037b7d700c422cdf6c3774d4883f4652f641f3f705'
# signes de chaque classe : (hors lettre), aucun, fatha, damma, kasra, soukoun, chadda, chadda + voyelle, tanwīn, chadda + tanwīn
F, D, K, S, C, FF, DD, KK = '\u064e', '\u064f', '\u0650', '\u0652', '\u0651', '\u064b', '\u064c', '\u064d'
LABELS = ['', '', F, D, K, S, C, C + F, C + D, C + K, FF, DD, KK, C + FF, C + DD, C + KK]

model_path, config_path, out_path = sys.argv[1:4]
raw = open(model_path, 'rb').read()
if hashlib.sha256(raw).hexdigest() != SHA:
    sys.exit('model.onnx : ce n’est pas la version 0.3.0 attendue')
W = {i.name: numpy_helper.to_array(i) for i in onnx.load_from_string(raw).graph.initializer}
tables = []


def full(name, a):
    tables.append((name, 'f', a.shape, a.astype('<f4').tobytes()))


def small(name, a):  # a : [sorties, entrées]
    scale = np.abs(a).max(1) / 127
    scale[scale == 0] = 1
    tables.append((name, 'q', a.shape, scale.astype('<f4').tobytes() + np.round(a / scale[:, None]).astype(np.int8).tobytes()))


small('emb', W['model.embedding.weight'])
for layer, (w, r, b) in enumerate([(930, 931, 929), (973, 974, 972), (1016, 1017, 1015)]):
    for way in (0, 1):
        small(f'g{layer}{way}w', W[f'onnx::GRU_{w}'][way])
        small(f'g{layer}{way}r', W[f'onnx::GRU_{r}'][way])
        full(f'g{layer}{way}b', W[f'onnx::GRU_{b}'][way])
full('cnw', W['model.context_norm.weight'])
full('cnb', W['model.context_norm.bias'])
for k, (qkv, o, x, y) in enumerate([(1018, 1026, 1027, 1028), (1029, 1037, 1038, 1039)]):
    p = f'model.attn_blocks.{k}.'
    for name, table, bias in (('qkv', qkv, 'attn.in_proj_bias'), ('o', o, 'attn.out_proj.bias'), ('x', x, 'ff.0.bias'), ('y', y, 'ff.3.bias')):
        small(f'a{k}{name}', W[f'onnx::MatMul_{table}'].T)
        full(f'a{k}{name}b', W[p + bias])
    for name, key in (('s1', 'scale1'), ('s2', 'scale2'), ('n1w', 'norm1.weight'), ('n1b', 'norm1.bias'), ('n2w', 'norm2.weight'), ('n2b', 'norm2.bias')):
        full(f'a{k}{name}', W[p + key])
for k in range(8):
    p = f'model.experts.{k}.'
    small(f'e{k}x', W[f'onnx::MatMul_{1040 + 2 * k}'].T)
    full(f'e{k}xb', W[p + 'fc1.bias'])
    small(f'e{k}y', W[f'onnx::MatMul_{1041 + 2 * k}'].T)
    full(f'e{k}yb', W[p + 'fc2.bias'])
    full(f'e{k}g', W[p + 'gate'])
full('fnw', W['model.feature_norm.weight'])
full('fnb', W['model.feature_norm.bias'])
small('c', W['onnx::MatMul_1056'].T)
full('cb', W['model.classifier.bias'])

body, head = b'', []
for name, kind, shape, data in tables:
    body += b'\0' * (-len(body) % 4)
    head.append([name, kind, list(shape), len(body)])
    body += data
header = json.dumps({'t': head, 'ids': json.load(open(config_path, encoding='utf8'))['sym2id'], 'lab': LABELS}, ensure_ascii=False).encode()
header += b' ' * (-(len(header) + 4) % 4)
with open(out_path, 'wb') as f:
    f.write(len(header).to_bytes(4, 'little') + header + body)
print(out_path, 4 + len(header) + len(body), 'octets')

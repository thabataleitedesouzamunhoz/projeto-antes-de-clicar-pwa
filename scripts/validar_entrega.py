"""Valida apenas estrutura documental. Nao testa produto nem autenticidade de evidencias."""
from pathlib import Path
import re
import sys

root = Path(__file__).resolve().parents[1]
required = [
    'README.md', 'AGENTS.md', 'docs/produto/lean-canvas.md',
    'docs/produto/hipotese.md', 'docs/produto/prd.md',
    'docs/diario/checkpoint-01.md',
]
errors = []
for name in required:
    path = root / name
    if not path.is_file() or not path.read_text(encoding='utf-8').strip():
        errors.append('Arquivo obrigatorio ausente/vazio: ' + name)

readme = (root / 'README.md').read_text(encoding='utf-8') if (root / 'README.md').is_file() else ''
for field in sorted(set(re.findall(r'PREENCHER_[A-Z_]+', readme))):
    errors.append('Substituir campo de identificacao no README: ' + field)

for name, count in [('docs/produto/prd.md', 6), ('docs/produto/lean-canvas.md', 9)]:
    path = root / name
    content = path.read_text(encoding='utf-8') if path.is_file() else ''
    for num in range(1, count + 1):
        if not re.search(r'^## ' + str(num) + r'\. ', content, re.M):
            errors.append(f'Secao {num} ausente em {name}')

for name in required:
    path = root / name
    if not path.is_file():
        continue
    content = path.read_text(encoding='utf-8')
    for target in re.findall(r'\[[^\]]+\]\(([^)]+)\)', content):
        if '://' in target or target.startswith('#'):
            continue
        local = target.split('#')[0]
        if local and not (path.parent / local).exists():
            errors.append(f'Link local inexistente em {name}: {target}')

if errors:
    print('Entrega documental precisa de ajustes:')
    print('\n'.join('- ' + error for error in errors))
    sys.exit(1)
print('Estrutura documental OK. Conteudo, aprovacao do POD, protecao da main e tag exigem conferencia humana.')

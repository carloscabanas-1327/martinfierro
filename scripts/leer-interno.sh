#!/usr/bin/env bash
# Lee una dirección interna de martinfierro.org (/go/, /kp/ o /sc/) mandando la
# clave de ANUNCIANTES en la cabecera x-go-clave. Desde el 4/12/2026, sin clave
# esas direcciones responden 404 "No encontrado".
#
#   bash scripts/leer-interno.sh go/README_FIRST
#   bash scripts/leer-interno.sh go/_mapa.json > /tmp/mapa.json
#
# La clave se busca, en este orden:
#   1. la variable de entorno GO_CLAVE (por ejemplo, secreto de Cloudflare Pages);
#   2. .anunciantes/clave-go en la raíz del repo (ignorado por git);
#   3. /mnt/project-files/.anunciantes/clave-go (archivos del proyecto en la nube).
#
# El repositorio es público: la clave nunca va en un archivo versionado, en
# public/, en dist/ ni en código que corra en el navegador.
set -euo pipefail
cd "$(dirname "$0")/.."

ruta="${1:?Uso: leer-interno.sh <go/README_FIRST | go/_mapa.json | kp/README | sc/README | ...>}"
ruta="${ruta#/}"
case "$ruta" in
  go/*|kp/*|sc/*) ;;
  *) echo "Solo se leen direcciones bajo go/, kp/ o sc/." >&2; exit 2 ;;
esac

clave="${GO_CLAVE:-}"
for archivo in .anunciantes/clave-go /mnt/project-files/.anunciantes/clave-go; do
  [[ -n "$clave" ]] && break
  [[ -r "$archivo" ]] && clave="$(tr -d ' \r\n' < "$archivo")"
done
if [[ -z "$clave" ]]; then
  echo "Falta la clave: definí GO_CLAVE o creá .anunciantes/clave-go (una línea)." >&2
  exit 1
fi

# La clave va por cabecera (no en la URL) para que no quede en historiales ni logs.
curl -fsS -H "x-go-clave: $clave" "https://martinfierro.org/$ruta"

---
description: "Gera PDF profissional Microsoft-branded via HTML + WeasyPrint. Cores do logo ciclam por secao, TOC clicavel, status badges. USE FOR: criar PDF, gerar pdf, batch PDF, PDF executivo, PDF com tabelas."
agent: "Document Creator"
---

# Gerar PDF Microsoft-Branded

Gera PDF profissional via pipeline Markdown → HTML → WeasyPrint.

## Input

**Titulo:** {{titulo}}
**Tipo:** {{tipo_documento}} (Relatorio, Proposta, Whitepaper, Avaliacao, Guia, Brief Executivo)
**Publico:** {{publico}}
**Resumo do conteudo:** {{conteudo}}
**Autor:** {{autor}}

## Instructions

1. Carregar a skill pdf-creator para regras de branding
2. Verificar WeasyPrint instalado (`python3 -c "import weasyprint"`)
3. Se conteudo novo: criar MD fonte em `output/md/` com frontmatter YAML
4. Rodar `sources/scripts/generate_all_pdfs.py --file <slug> --force`
5. Validar resultado contra o checklist da skill

## Rules

- Pipeline HTML→WeasyPrint (nunca reportlab direto)
- Script batch: `sources/scripts/generate_all_pdfs.py`
- Cores do logo MS ciclam por secao H2
- TOC clicavel na pagina 2
- Conteudo em pt-BR
- Tables use Microsoft styling: blue headers, alternating rows, gray borders
- KPI cards use large numbers with brand colors
- Callout boxes for key insights (info=blue, warning=yellow, success=green, critical=red)
- Never fabricate data — cite credible sources for all claims
- Filename: `{Title}_v{version}_{YYYY-MM-DD}.pdf`
- Save to `output/pdf/`, archive previous to `output/pdf/archive/`

## Capa — Padrao Editorial Obrigatorio

A capa segue padrao editorial (estilo Super Powers @ Petrobras):

- **Fundo branco** (`#FFFFFF`), nao azul
- **Logo colorido** Microsoft + GitHub centralizado (`logos/logo-msft-github-color-black.png`)
- **Titulo** em preto bold (`#2B2B2B`), centralizado
- **Subtitulo** em cinza (`#6E6E6E`), centralizado
- **4 dots** decorativos nas cores Microsoft (Red, Green, Blue, Yellow)
- **KPI strip** com 4 metricas-chave do documento (numeros grandes, labels uppercase)
- **Foto circular** da autora com borda gradiente 4 cores MS (`sources/images/paula-silva-photo.jpg`)
- **Autora**: Paula Silva, Latam Leader Software GBB, Microsoft Americas, paulasilva@microsoft.com
- **Metadata**: Preparado para CLIENT, Data, Versao
- **Rodape**: barra 4 cores + "CLIENT — Confidencial — DATA"

## Closing Page — Padrao Editorial Obrigatorio

Ultima pagina do PDF, gerada automaticamente pelo script. Reutiliza as mesmas classes CSS da capa:

- **Barra 4 cores** no topo (identica a capa)
- **Logo** Microsoft + GitHub centralizado (mesmo da capa)
- **"Obrigada!"** em 38pt bold (`#2B2B2B`)
- **"Próximos passos e contato"** em 12pt (`#6E6E6E`)
- **4 dots** decorativos (identicos a capa)
- **Bloco autora** identico ao da capa (foto circular 70pt com gradiente 4 cores, nome, cargo, empresa, email)
- **Disclaimer** em caixa sutil (`#F8F8FA`, borda `#E2E2E6`, `max-width: 95%`)
- **Rodape** identico ao da capa (barra 4 cores + texto)
- Sem headers/footers de pagina (`@page closing-page`)

## Diagramacao — Regras Editoriais

- Blocos de codigo (`pre`) permitem quebra entre paginas (`orphans: 4; widows: 4`) — nunca deixar paginas em branco
- Headings nunca ficam orfaos no final da pagina (`break-after: avoid` + `heading-group`)
- Disclaimer na closing page usa `max-width: 95%` para evitar palavras orfas na ultima linha

## Output

A complete `.pdf` file with:
1. Cover page editorial (fundo branco, foto autora, KPI strip, logo colorido)
2. Clickable TOC with page numbers
3. Content pages with consistent headers/footers and heading-groups (no orphan headings)
4. Formatted tables and KPI cards
5. References section (if data claims present)
6. Closing page editorial (Obrigada!, contato autora, disclaimer, rodape 4 cores)

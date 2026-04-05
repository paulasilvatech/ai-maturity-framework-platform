#!/usr/bin/env python3
"""
Batch generate professional PDF for all active markdowns in output/md/.
Uses HTML intermediate with weasyprint for pixel-perfect CSS Paged Media output.

Features:
- Cover page with Microsoft 4-color bar branding
- Clickable Table of Contents with page numbers (CSS target-counter)
- CSS page-break-after: avoid on headings — no orphan titles
- Responsive tables with word-wrap and alternating rows
- Blockquote callout boxes, code blocks with dark theme
- Headers/footers with doc title, version, page X/Y via @page rules
- KPI card support detected from table patterns

Usage:
    python3 sources/scripts/generate_all_pdfs.py
    python3 sources/scripts/generate_all_pdfs.py --dry-run
    python3 sources/scripts/generate_all_pdfs.py --file copilot-enablement
    python3 sources/scripts/generate_all_pdfs.py --force
    python3 sources/scripts/generate_all_pdfs.py --html   # also save .html
"""

import sys
import os
import re
import argparse
import html as html_mod
import json
import subprocess
import tempfile
from pathlib import Path

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
ROOT_DIR = os.path.abspath(os.path.join(SCRIPT_DIR, '..', '..'))
sys.path.insert(0, SCRIPT_DIR)

from md_parser import (
    parse_frontmatter, parse_body,
    extract_slug_version_date, list_active_mds, output_filename
)

MD_DIR = os.path.join(ROOT_DIR, 'output', 'md')
PDF_DIR = os.path.join(ROOT_DIR, 'output', 'pdf')

# ---------------------------------------------------------------------------
# CSS — Full Microsoft branding with CSS Paged Media
# ---------------------------------------------------------------------------

CSS = r"""
@page {
    size: A4;
    margin: 22mm 18mm 22mm 18mm;

    @top-left {
        content: string(doc-title);
        font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 7pt;
        color: #605E5C;
        max-width: 70%;
        text-overflow: ellipsis;
        white-space: nowrap;
        overflow: hidden;
    }
    @top-right {
        content: "v" string(doc-version);
        font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 7pt;
        color: #605E5C;
    }
    @bottom-center {
        content: counter(page) " / " counter(pages);
        font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 8pt;
        color: #605E5C;
    }
    @bottom-left {
        content: string(doc-client) " — Confidencial";
        font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 6.5pt;
        color: #9E9E9E;
    }
    @bottom-right {
        content: string(doc-date);
        font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
        font-size: 6.5pt;
        color: #9E9E9E;
    }
}

@page :first {
    margin: 0;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-center { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
}

* { box-sizing: border-box; }

body {
    font-family: 'Segoe UI', Helvetica, Arial, sans-serif;
    font-size: 9.5pt;
    line-height: 1.55;
    color: #323130;
    margin: 0;
    padding: 0;
}

/* Invisible string-set elements for page headers/footers */
.ss { display: block; height: 0; overflow: hidden; font-size: 0; }
.ss-title { string-set: doc-title content(); }
.ss-version { string-set: doc-version content(); }
.ss-date { string-set: doc-date content(); }
.ss-client { string-set: doc-client content(); }

/* ========== COVER PAGE ========== */
.cover {
    width: 210mm;
    height: 297mm;
    position: relative;
    page-break-after: always;
    overflow: hidden;
    background: #FFFFFF;
}

.cover-bar {
    height: 12px;
    background: linear-gradient(to right, #F25022 25%, #7FBA00 25% 50%, #00A4EF 50% 75%, #FFB900 75%);
}

.cover-hero {
    padding: 28mm 28mm 0 28mm;
    text-align: center;
}

.cover-logo {
    margin-bottom: 18mm;
}

.cover-logo img {
    height: 48pt;
    width: auto;
    max-width: 280pt;
}

.cover-title {
    font-size: 28pt;
    font-weight: 900;
    color: #2B2B2B;
    line-height: 1.12;
    margin-bottom: 20pt;
    margin-left: auto;
    margin-right: auto;
    max-width: 90%;
}

.cover-subtitle {
    font-size: 11pt;
    color: #6E6E6E;
    line-height: 1.6;
    margin-left: auto;
    margin-right: auto;
    max-width: 80%;
    margin-bottom: 24pt;
}

.cover-dots {
    display: flex;
    gap: 8pt;
    justify-content: center;
    margin: 0 0 24pt 0;
}

.cover-dot {
    width: 10pt;
    height: 10pt;
    border-radius: 50%;
    display: inline-block;
}

.cover-info-strip {
    display: flex;
    justify-content: center;
    gap: 0;
    margin: 0 auto 28pt auto;
    max-width: 85%;
    border: 1px solid #E2E2E6;
    border-radius: 8pt;
    overflow: hidden;
}

.cover-info-item {
    flex: 1;
    background: #F8F8FA;
    padding: 12pt 10pt;
    text-align: center;
    border-right: 1px solid #E2E2E6;
}

.cover-info-item:last-child { border-right: none; }

.cover-info-num {
    font-size: 20pt;
    font-weight: 700;
    line-height: 1.2;
}

.cover-info-label {
    font-size: 6.5pt;
    font-weight: 600;
    letter-spacing: 1pt;
    text-transform: uppercase;
    color: #6E6E6E;
    margin-top: 2pt;
}

/* Speaker / Author */
.cover-speaker {
    display: flex;
    align-items: center;
    gap: 16pt;
    justify-content: center;
    margin: 36pt auto 0 auto;
}

.cover-speaker-av {
    width: 70pt;
    height: 70pt;
    border-radius: 50%;
    background: linear-gradient(135deg, #F25022, #FFB900, #7FBA00, #00A4EF);
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 3pt;
    flex-shrink: 0;
}

.cover-speaker-photo {
    width: 100%;
    height: 100%;
    border-radius: 50%;
    object-fit: cover;
    display: block;
}

.cover-speaker-info {
    text-align: left;
}

.cover-speaker-name {
    font-size: 16pt;
    font-weight: 700;
    color: #2B2B2B;
    margin-bottom: 2pt;
}

.cover-speaker-title {
    font-size: 8.5pt;
    color: #6E6E6E;
    line-height: 1.5;
}

.cover-speaker-title strong {
    color: #0078D4;
    font-weight: 600;
}

.cover-body {
    padding: 28pt 28mm 0 28mm;
    text-align: center;
}

.cover-meta {
    background: #F8F8FA;
    border: 1px solid #E2E2E6;
    padding: 10pt 16pt;
    border-radius: 6pt;
    font-size: 8pt;
    line-height: 2;
    color: #2B2B2B;
    display: inline-block;
    text-align: left;
}

.cover-meta strong { color: #0078D4; }

.cover-footer {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
}

.cover-footer-bar {
    height: 12px;
    background: linear-gradient(to right, #F25022 25%, #7FBA00 25% 50%, #00A4EF 50% 75%, #FFB900 75%);
}

.cover-footer-text {
    text-align: center;
    font-size: 7pt;
    color: #9E9E9E;
    padding: 6pt 0 10pt 0;
}

/* ========== CLOSING PAGE ========== */
.closing {
    width: 210mm;
    height: 297mm;
    position: relative;
    page-break-before: always;
    overflow: hidden;
    background: #FFFFFF;
}

@page closing-page {
    margin: 0;
    @top-left { content: none; }
    @top-right { content: none; }
    @bottom-center { content: none; }
    @bottom-left { content: none; }
    @bottom-right { content: none; }
}
.closing { page: closing-page; }

.closing-hero {
    padding: 60mm 28mm 0 28mm;
    text-align: center;
}

.closing-hero .cover-logo {
    margin-bottom: 24pt;
}

.closing-thankyou {
    font-size: 38pt;
    font-weight: 900;
    color: #2B2B2B;
    margin: 0 0 8pt 0;
    letter-spacing: -0.5pt;
}

.closing-subtitle {
    font-size: 12pt;
    color: #6E6E6E;
    margin: 0 0 28pt 0;
}

.closing-dots {
    text-align: center;
    margin: 0 0 36pt 0;
}

.closing-dots .cover-dot {
    margin: 0 4pt;
}

.closing-email-block {
    margin: 28pt 0 12pt 0;
}

.closing-email-block a {
    font-size: 11pt;
    color: #0078D4;
    font-weight: 600;
    text-decoration: none;
}

.closing-meta {
    background: #F8F8FA;
    border: 1px solid #E2E2E6;
    padding: 10pt 16pt;
    border-radius: 6pt;
    font-size: 7.5pt;
    line-height: 1.8;
    color: #9E9E9E;
    display: inline-block;
    text-align: center;
    margin-top: 20pt;
    max-width: 95%;
}

/* ========== TABLE OF CONTENTS ========== */
.toc-page { page-break-after: always; }

.toc-heading {
    font-size: 18pt;
    font-weight: 700;
    color: #0078D4;
    margin-bottom: 18pt;
    padding-bottom: 6pt;
    border-bottom: 3px solid #0078D4;
}

.toc {
    list-style: none;
    padding: 0;
    margin: 0;
}

.toc li {
    margin: 0;
    padding: 0;
}

.toc a {
    text-decoration: none;
    color: #323130;
    display: flex;
    align-items: baseline;
    font-size: 9.5pt;
    line-height: 2.2;
    border-bottom: 1px solid #F3F2F1;
    padding: 0 2pt;
}

.toc a:hover { background: #F9F9F9; }

.toc a::after {
    content: target-counter(attr(href url), page);
    flex-shrink: 0;
    font-weight: 600;
    color: #0078D4;
    min-width: 24pt;
    text-align: right;
}

.toc .toc-dots {
    flex: 1;
    border-bottom: 1px dotted #D2D0CE;
    margin: 0 8pt;
    height: 0;
    align-self: baseline;
}

.toc .toc-num {
    color: #0078D4;
    font-weight: 600;
    margin-right: 6pt;
    min-width: 20pt;
}

.toc .h3-item a {
    padding-left: 20pt;
    font-size: 8.5pt;
    color: #605E5C;
    line-height: 2;
}

.toc .h3-item a::after { color: #605E5C; font-weight: 400; }

/* ========== MS LOGO 4-COLOR SECTION CYCLING ========== */
.sec-color-0 h2 { color: #F25022; border-bottom-color: #F25022; }
.sec-color-1 h2 { color: #7FBA00; border-bottom-color: #7FBA00; }
.sec-color-2 h2 { color: #00A4EF; border-bottom-color: #00A4EF; }
.sec-color-3 h2 { color: #FFB900; border-bottom-color: #FFB900; }

.sec-color-0 th { background: #F25022; border-color: #C13B1B; }
.sec-color-1 th { background: #7FBA00; border-color: #5F8C00; }
.sec-color-2 th { background: #00A4EF; border-color: #0078D4; }
.sec-color-3 th { background: #FFB900; border-color: #D49C00; }

.sec-color-0 blockquote { border-left-color: #F25022; background: #FEF0EC; }
.sec-color-1 blockquote { border-left-color: #7FBA00; background: #F4F9EC; }
.sec-color-2 blockquote { border-left-color: #00A4EF; background: #EFF6FC; }
.sec-color-3 blockquote { border-left-color: #FFB900; background: #FFF8E5; }

.sec-color-0 .cover-meta strong,
.sec-color-0 table.kv td:first-child { color: #F25022; }
.sec-color-1 table.kv td:first-child { color: #7FBA00; }
.sec-color-2 table.kv td:first-child { color: #00A4EF; }
.sec-color-3 table.kv td:first-child { color: #FFB900; }

.sec-color-0 .toc-num { color: #F25022; }
.sec-color-1 .toc-num { color: #7FBA00; }
.sec-color-2 .toc-num { color: #00A4EF; }
.sec-color-3 .toc-num { color: #FFB900; }

/* Only chapter-level sections force page breaks */
.section-block.chapter {
    page-break-before: always;
}

.section-block.chapter.first-section {
    page-break-before: auto;
}

.section-block {
    page-break-before: auto;
}

/* ========== EXECUTIVE INTRO ========== */
.intro-page {
    page-break-after: always;
}

.intro-heading {
    font-size: 18pt;
    font-weight: 700;
    color: #0078D4;
    margin-bottom: 14pt;
    padding-bottom: 6pt;
    border-bottom: 3px solid #0078D4;
}

.intro-text {
    font-size: 10.5pt;
    line-height: 1.65;
    color: #323130;
    margin-bottom: 10pt;
}

.intro-kpis {
    display: flex;
    flex-wrap: wrap;
    gap: 12pt;
    margin: 16pt 0;
}

.intro-kpi {
    flex: 1 1 45%;
    background: #F9F9F9;
    border-left: 4px solid #0078D4;
    padding: 10pt 14pt;
    border-radius: 0 6px 6px 0;
}

.intro-kpi-num {
    font-size: 22pt;
    font-weight: 700;
    color: #0078D4;
    line-height: 1.1;
}

.intro-kpi-label {
    font-size: 8.5pt;
    color: #605E5C;
    margin-top: 2pt;
}

.intro-bar {
    height: 4px;
    margin: 18pt 0;
    background: linear-gradient(to right, #F25022 25%, #7FBA00 25% 50%, #00A4EF 50% 75%, #FFB900 75%);
    border-radius: 2px;
}

/* ========== HEADINGS ========== */
h2 {
    font-size: 14pt;
    font-weight: 700;
    color: #0078D4;
    margin-top: 0;
    margin-bottom: 6pt;
    padding-bottom: 3pt;
    border-bottom: 2px solid #0078D4;
    break-after: avoid;
    page-break-after: avoid;
}

h3 {
    font-size: 11pt;
    font-weight: 600;
    color: #323130;
    margin-top: 10pt;
    margin-bottom: 4pt;
    break-after: avoid;
    page-break-after: avoid;
}

h4 {
    font-size: 9.5pt;
    font-weight: 600;
    color: #605E5C;
    margin-top: 8pt;
    margin-bottom: 3pt;
    break-after: avoid;
    page-break-after: avoid;
}

p {
    margin: 0 0 5pt 0;
    orphans: 3;
    widows: 3;
}

/* ========== TABLES ========== */
table {
    width: 100%;
    border-collapse: collapse;
    margin: 5pt 0 8pt 0;
    font-size: 8pt;
}

thead { display: table-header-group; }

tr {
    break-inside: avoid;
    page-break-inside: avoid;
}

th {
    background: #0078D4;
    color: #FFFFFF;
    font-weight: 600;
    text-align: left;
    padding: 7pt 8pt;
    border: 1px solid #005A9E;
    font-size: 8pt;
    white-space: normal;
    word-wrap: break-word;
}

td {
    padding: 5pt 8pt;
    border: 1px solid #E1DFDD;
    vertical-align: top;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: none;
    white-space: normal;
}

/* Status badges */
.badge {
    display: inline-block;
    font-size: 7pt;
    font-weight: 600;
    padding: 2pt 7pt;
    border-radius: 8pt;
    text-transform: uppercase;
    letter-spacing: 0.3pt;
}
.badge-green { background: #E8F5E9; color: #107C10; }
.badge-blue { background: #EFF6FC; color: #0078D4; }
.badge-yellow { background: #FFF8E5; color: #8A6D00; }
.badge-red { background: #FDEDED; color: #E81123; }
.badge-purple { background: #F3EEFB; color: #5C2D91; }
.badge-gray { background: #F3F2F1; color: #605E5C; }

tbody tr:nth-child(even) { background: #FAFAFA; }
tbody tr:nth-child(odd) { background: #FFFFFF; }

/* Compact 2-column key-value tables */
table.kv td:first-child {
    font-weight: 600;
    color: #0078D4;
    width: 35%;
    white-space: nowrap;
}

/* ========== LISTS ========== */
ul, ol {
    margin: 2pt 0 6pt 0;
    padding-left: 16pt;
}

li {
    margin-bottom: 2pt;
    line-height: 1.45;
}

li > ul, li > ol { margin-top: 1pt; margin-bottom: 1pt; }

/* ========== BLOCKQUOTES ========== */
blockquote {
    margin: 5pt 0;
    padding: 7pt 12pt;
    background: #EFF6FC;
    border-left: 4px solid #0078D4;
    border-radius: 0 4px 4px 0;
    font-style: italic;
    color: #323130;
    break-inside: avoid;
    page-break-inside: avoid;
}

blockquote p { margin: 0; font-style: italic; }

/* ========== CODE ========== */
code {
    font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
    font-size: 8pt;
    background: #F3F2F1;
    padding: 1pt 4pt;
    border-radius: 3px;
}

pre {
    background: #1E1E1E;
    color: #D4D4D4;
    padding: 12pt 14pt;
    border-radius: 6px;
    font-family: 'Cascadia Code', 'Fira Code', Consolas, monospace;
    font-size: 7.5pt;
    line-height: 1.5;
    white-space: pre-wrap;
    overflow-wrap: break-word;
    margin: 8pt 0 12pt 0;
    orphans: 4;
    widows: 4;
}

/* Short code blocks (≤12 lines / ~180pt) stay together; long ones may split */
pre.short-code {
    break-inside: avoid;
    page-break-inside: avoid;
}

pre code {
    background: none;
    padding: 0;
    color: inherit;
    font-size: inherit;
}

/* ========== MISC ========== */
strong { font-weight: 600; }
em { font-style: italic; }
a {
    color: #0078D4;
    text-decoration: underline;
    word-break: break-word;
}

.toc a,
.cover a {
    text-decoration: none;
}

.references {
    font-size: 7.5pt;
    color: #605E5C;
    border-top: 1px solid #D2D0CE;
    padding-top: 8pt;
    margin-top: 18pt;
}

/* Force headings to stay with next 2 elements */
h2 + *, h3 + *, h4 + * {
    break-before: avoid;
    page-break-before: avoid;
}

h2 + * + *, h3 + * + * {
    break-before: avoid;
    page-break-before: avoid;
}

/* Keep-together group: heading + first content block never split */
.keep-together {
    break-inside: avoid;
    page-break-inside: avoid;
}

/* Heading groups: ensure heading is never orphaned at page bottom */
.heading-group {
    break-inside: avoid;
    page-break-inside: avoid;
    margin-bottom: 0;
}

/* ========== IMAGES ========== */
img {
    max-width: 100%;
    max-height: 660pt;
    height: auto;
    display: block;
    margin: 6pt auto;
    break-inside: avoid;
    page-break-inside: avoid;
    object-fit: contain;
}

figure {
    margin: 6pt 0;
    text-align: center;
    break-inside: avoid;
    page-break-inside: avoid;
}

figcaption {
    font-size: 7.5pt;
    color: #605E5C;
    font-style: italic;
    margin-top: 3pt;
    text-align: center;
}

/* Mermaid rendered diagrams */
.mermaid-diagram {
    text-align: center;
    margin: 6pt 0;
    break-inside: avoid;
    page-break-inside: avoid;
}

.mermaid-diagram svg {
    max-width: 100%;
    max-height: 660pt;
    height: auto;
    width: auto;
}

.mermaid-portrait svg {
    max-height: 600pt;
    max-width: 85%;
}

.mermaid-landscape svg {
    max-height: 450pt;
    max-width: 100%;
}

.mermaid-diagram img {
    max-width: 95%;
    max-height: 660pt;
    margin: 0 auto;
}

.mermaid-fallback {
    background: #F9F9F9;
    border: 1px solid #D2D0CE;
    border-radius: 6px;
    padding: 8pt;
    margin: 5pt 0;
    font-size: 8pt;
    color: #605E5C;
    text-align: center;
    font-style: italic;
}
"""


# ---------------------------------------------------------------------------
# Markdown -> HTML
# ---------------------------------------------------------------------------

# Global base dir for resolving relative image paths (set per-file)
_current_base_dir = ''
_mermaid_temp_files: list[str] = []

MICROSOFT_RED = '#F25022'
MICROSOFT_GREEN = '#7FBA00'
MICROSOFT_BLUE = '#00A4EF'
MICROSOFT_YELLOW = '#FFB900'

MERMAID_COLOR_MAP = {
    '#f25022': MICROSOFT_RED,
    '#e81123': MICROSOFT_RED,
    '#fdeded': MICROSOFT_RED,
    '#7fba00': MICROSOFT_GREEN,
    '#107c10': MICROSOFT_GREEN,
    '#e8f5e9': MICROSOFT_GREEN,
    '#00a4ef': MICROSOFT_BLUE,
    '#0078d4': MICROSOFT_BLUE,
    '#eff6fc': MICROSOFT_BLUE,
    '#ffb900': MICROSOFT_YELLOW,
    '#fff3e0': MICROSOFT_YELLOW,
    '#fff8e5': MICROSOFT_YELLOW,
}


def _resolve_img_src(src: str) -> str:
    """Resolve image src to absolute file:// URI."""
    if src.startswith(('http://', 'https://', 'data:', 'file://')):
        return src
    abs_path = os.path.join(_current_base_dir, src)
    if os.path.exists(abs_path):
        return Path(abs_path).as_uri()
    return src


def _resolve_href(href: str) -> str:
    """Resolve relative links to absolute file:// URIs when possible."""
    if href.startswith(('#', 'http://', 'https://', 'mailto:', 'file://')):
        return href
    abs_path = os.path.join(_current_base_dir, href)
    if os.path.exists(abs_path):
        return Path(abs_path).as_uri()
    return href


def _escape_attr(value: str) -> str:
    return html_mod.escape(value, quote=True)


def _normalize_mermaid_color(color: str) -> str:
    return MERMAID_COLOR_MAP.get(color.lower(), MICROSOFT_BLUE)


def md_inline(text: str) -> str:
    """Convert markdown inline to HTML."""
    text = html_mod.escape(text)
    text = re.sub(r'`(.+?)`', r'<code>\1</code>', text)
    text = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', text)
    text = re.sub(r'__(.+?)__', r'<strong>\1</strong>', text)
    text = re.sub(r'(?<![*\w])\*([^*]+?)\*(?![*\w])', r'<em>\1</em>', text)
    # Inline images ![alt](src)
    def _img_repl(m):
        alt = m.group(1)
        src = _resolve_img_src(m.group(2))
        return f'<img src="{_escape_attr(src)}" alt="{_escape_attr(alt)}">'

    def _link_repl(m):
        label = m.group(1)
        href = _resolve_href(m.group(2).strip())
        return f'<a href="{_escape_attr(href)}">{label}</a>'

    text = re.sub(r'!\[([^\]]*)\]\(([^)]+)\)', _img_repl, text)
    text = re.sub(r'\[([^\]]+)\]\(([^)]+)\)', _link_repl, text)
    return text


def body_to_html(body: str) -> tuple[str, list[dict]]:
    """Parse markdown body -> (html_string, toc_entries)."""
    parts = []
    toc = []
    lines = body.split('\n')
    i = 0
    h2_num = 0
    section_open = False
    current_color_idx = 0

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        if stripped in {'---', '***', '___'}:
            i += 1
            continue

        # Skip TOC links
        if re.match(r'^- \[.+\]\(#.+\)$', stripped):
            i += 1
            continue

        # Skip H1 (on cover)
        if re.match(r'^# ', stripped):
            i += 1
            continue

        # Skip metadata sections already handled by cover/TOC
        _SKIP_SECTIONS = {
            'table of contents', 'change log', 'changelog',
            'sumario', 'indice', 'historico de alteracoes',
            'como ler este documento',
        }

        # H2 — each section gets a different MS logo color
        m = re.match(r'^## (.+)$', stripped)
        if m:
            title = m.group(1).strip()
            if title.lower() in _SKIP_SECTIONS:
                # Skip this heading and all content until next H2
                i += 1
                while i < len(lines):
                    s = lines[i].strip()
                    if re.match(r'^## ', s):
                        break
                    i += 1
                continue
            anchor = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')
            if section_open:
                parts.append('</div>')  # close previous section
            h2_num += 1
            color_idx = (h2_num - 1) % 4
            current_color_idx = color_idx
            # Detect chapter-level sections (numbered profiles or structural)
            is_chapter = bool(re.match(r'^\d+\.\s', title))
            first_class = ' first-section' if h2_num == 1 else ''
            chapter_class = ' chapter' if is_chapter else ''
            toc.append({'id': anchor, 'text': title, 'level': 2, 'num': h2_num, 'color': color_idx})
            parts.append(f'<div class="section-block sec-color-{color_idx}{chapter_class}{first_class}">')
            parts.append(f'<h2 id="{anchor}">{html_mod.escape(title)}</h2>')
            section_open = True
            i += 1
            continue

        # H3
        m = re.match(r'^### (.+)$', stripped)
        if m:
            title = m.group(1).strip()
            anchor = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')
            toc.append({'id': anchor, 'text': title, 'level': 3, 'num': 0, 'color': current_color_idx})
            parts.append(f'<h3 id="{anchor}">{html_mod.escape(title)}</h3>')
            i += 1
            continue

        # H4
        m = re.match(r'^#### (.+)$', stripped)
        if m:
            title = m.group(1).strip()
            anchor = re.sub(r'[^a-z0-9]+', '-', title.lower()).strip('-')
            parts.append(f'<h4 id="{anchor}">{html_mod.escape(title)}</h4>')
            i += 1
            continue

        # Image line: ![alt](src)
        img_m = re.match(r'^!\[([^\]]*)\]\(([^)]+)\)$', stripped)
        if img_m:
            alt = html_mod.escape(img_m.group(1))
            src = _resolve_img_src(img_m.group(2))
            parts.append(f'<figure><img src="{src}" alt="{alt}"><figcaption>{alt}</figcaption></figure>')
            i += 1
            continue

        # Code block (with Mermaid support)
        if stripped.startswith('```'):
            lang = stripped[3:].strip().lower()
            code_lines = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith('```'):
                code_lines.append(lines[i])
                i += 1
            i += 1

            if lang == 'mermaid':
                svg_html = _render_mermaid('\n'.join(code_lines))
                parts.append(svg_html)
            else:
                code_text = html_mod.escape('\n'.join(code_lines))
                parts.append(f'<pre><code>{code_text}</code></pre>')
            continue

        # Blockquote
        if stripped.startswith('>'):
            q = []
            while i < len(lines) and lines[i].strip().startswith('>'):
                q.append(lines[i].strip().lstrip('> ').strip())
                i += 1
            parts.append(f'<blockquote><p>{md_inline(" ".join(q))}</p></blockquote>')
            continue

        # Table
        if stripped.startswith('|') and stripped.endswith('|'):
            rows = []
            while i < len(lines) and lines[i].strip().startswith('|') and lines[i].strip().endswith('|'):
                rows.append(lines[i].strip())
                i += 1
            parts.append(_table_html(rows))
            continue

        # Bullet list
        if re.match(r'^[-*] ', stripped):
            parts.append('<ul>')
            while i < len(lines):
                s = lines[i].strip()
                if re.match(r'^[-*] ', s):
                    item = s.lstrip('-* ').strip()
                    subs = []
                    i += 1
                    while i < len(lines) and lines[i].startswith('  ') and lines[i].strip():
                        sub_s = lines[i].strip()
                        if re.match(r'^[-*] ', sub_s):
                            subs.append(sub_s.lstrip('-* ').strip())
                        else:
                            item += ' ' + sub_s
                        i += 1
                    li = f'<li>{md_inline(item)}'
                    if subs:
                        li += '<ul>' + ''.join(f'<li>{md_inline(s)}</li>' for s in subs) + '</ul>'
                    li += '</li>'
                    parts.append(li)
                elif not s:
                    i += 1
                    break
                else:
                    break
            parts.append('</ul>')
            continue

        # Numbered list
        if re.match(r'^\d+\. ', stripped):
            parts.append('<ol>')
            while i < len(lines):
                s = lines[i].strip()
                if re.match(r'^\d+\. ', s):
                    item = re.sub(r'^\d+\. ', '', s).strip()
                    parts.append(f'<li>{md_inline(item)}</li>')
                    i += 1
                elif not s:
                    i += 1
                    break
                else:
                    break
            parts.append('</ol>')
            continue

        # Paragraph
        para = [stripped]
        i += 1
        while i < len(lines):
            s = lines[i].strip()
            if not s or s.startswith('#') or s.startswith('|') or s.startswith('```') or s.startswith('>') or s.startswith('![') or re.match(r'^[-*] ', s) or re.match(r'^\d+\. ', s):
                break
            para.append(s)
            i += 1
        parts.append(f'<p>{md_inline(" ".join(para))}</p>')

    if section_open:
        parts.append('</div>')  # close last section

    html_str = '\n'.join(parts)

    # Post-process: wrap h3/h4 + next sibling element in heading-group div
    # to prevent orphan headings at page bottom (WeasyPrint break-inside: avoid)
    html_str = _wrap_heading_groups(html_str)

    return html_str, toc


def _wrap_heading_groups(html: str) -> str:
    """Wrap each h3/h4 heading + the immediately following content block
    in a <div class="heading-group"> so WeasyPrint keeps them together.
    This prevents orphan headings at the bottom of a page."""
    # Match h3 or h4 followed by a content element (p, table, ul, ol, blockquote, figure, pre)
    pattern = re.compile(
        r'(<h[34][^>]*>.*?</h[34]>)\s*\n'
        r'(<(?:p|table|ul|ol|blockquote|figure|pre|div)[^>]*>(?:.*?)</(?:p|table|ul|ol|blockquote|figure|pre|div)>)',
        re.DOTALL
    )
    html = pattern.sub(
        r'<div class="heading-group">\1\n\2</div>',
        html
    )
    return html


def _table_html(rows: list[str]) -> str:
    """Convert markdown table rows -> HTML."""
    def split(row):
        return [c.strip() for c in row.strip('|').split('|')]

    if len(rows) < 2:
        return ''

    headers = split(rows[0])
    data_start_idx = 1

    if headers and all(re.match(r'^[-: ]+$', cell) for cell in headers):
        if len(headers) == 4:
            headers = ['', 'Sem IA', 'Com IA', 'Redução']
        else:
            headers = [''] * len(headers)
        data_start_idx = 1

    # Detect 2-column key-value table
    is_kv = len(headers) == 2 and any(
        h.lower() in ('campo', 'field', 'indicador', 'elemento', 'element', 'item', 'regra')
        for h in headers
    )

    cls = ' class="kv"' if is_kv else ''
    h = f'<table{cls}>\n<thead><tr>'
    for hdr in headers:
        h += f'<th>{md_inline(hdr)}</th>'
    h += '</tr></thead>\n<tbody>'

    for row in rows[data_start_idx:]:
        cells = split(row)
        if all(re.match(r'^[-: ]+$', c) for c in cells):
            continue
        h += '<tr>'
        for ci, c in enumerate(cells):
            cell_html = _apply_badge(md_inline(c), headers[ci] if ci < len(headers) else '')
            h += f'<td>{cell_html}</td>'
        h += '</tr>\n'

    h += '</tbody></table>'
    return h


# Status badge patterns
_BADGE_MAP = {
    'ativo': 'green', 'active': 'green', 'completo': 'green', 'complete': 'green',
    'concluido': 'green', 'done': 'green', 'sim': 'green', 'yes': 'green',
    'produtivo': 'green', 'productive': 'green', 'aprovado': 'green',
    'em andamento': 'blue', 'in progress': 'blue', 'em progresso': 'blue',
    'em desenvolvimento': 'blue', 'in dev': 'blue', 'parcial': 'blue',
    'planejado': 'yellow', 'planned': 'yellow', 'pendente': 'yellow',
    'pending': 'yellow', 'futuro': 'yellow', 'future': 'yellow',
    'bloqueado': 'red', 'blocked': 'red', 'critico': 'red', 'critical': 'red',
    'nao': 'red', 'no': 'red', 'indisponivel': 'red', 'unavailable': 'red',
    'rascunho': 'gray', 'draft': 'gray', 'review': 'purple', 'revisao': 'purple',
}

_BADGE_HEADERS = {'status', 'fase', 'phase', 'estado', 'state', 'situacao',
                  'disponibilidade', 'availability', 'prioridade', 'priority'}


def _apply_badge(cell_html: str, header: str) -> str:
    """Apply status badge if header and value match known patterns."""
    if header.lower().strip() not in _BADGE_HEADERS:
        return cell_html
    text_lower = cell_html.strip().lower()
    # Strip HTML tags for matching
    plain = re.sub(r'<[^>]+>', '', text_lower).strip()
    for pattern, color in _BADGE_MAP.items():
        if plain == pattern or plain.startswith(pattern):
            return f'<span class="badge badge-{color}">{cell_html}</span>'
    return cell_html


# ---------------------------------------------------------------------------
# Mermaid rendering
# ---------------------------------------------------------------------------


def _track_temp_path(path: str):
    _mermaid_temp_files.append(path)


def _normalize_mermaid_branding(mermaid_code: str) -> str:
    """Convert explicit Mermaid node fills into white-fill Microsoft-outline styling."""
    normalized = []
    for line in mermaid_code.splitlines():
        match = re.match(r'^(\s*)style\s+(\S+)\s+(.+?)\s*$', line)
        if not match:
            normalized.append(line)
            continue

        indent, node_name, attrs = match.groups()
        fill_match = re.search(r'fill:([^,\s]+)', attrs)
        stroke_match = re.search(r'stroke:([^,\s]+)', attrs)
        color_match = re.search(r'color:([^,\s]+)', attrs)

        border_color = MICROSOFT_BLUE
        if fill_match:
            border_color = _normalize_mermaid_color(fill_match.group(1))
        elif stroke_match:
            border_color = _normalize_mermaid_color(stroke_match.group(1))

        text_color = '#323130'

        normalized.append(
            f'{indent}style {node_name} fill:#FFFFFF,stroke:{border_color},stroke-width:2px,color:{text_color}'
        )
    return '\n'.join(normalized)


def _create_mermaid_config() -> str:
    """Create a temporary Mermaid config file with Microsoft-aligned styling."""
    config = {
        'theme': 'base',
        'themeVariables': {
            'background': '#FFFFFF',
            'mainBkg': '#FFFFFF',
            'secondBkg': '#FFFFFF',
            'tertiaryColor': '#FFFFFF',
            'primaryColor': '#FFFFFF',
            'secondaryColor': '#FFFFFF',
            'primaryBorderColor': '#0078D4',
            'secondaryBorderColor': '#0078D4',
            'tertiaryBorderColor': '#0078D4',
            'lineColor': '#605E5C',
            'primaryTextColor': '#323130',
            'secondaryTextColor': '#323130',
            'tertiaryTextColor': '#323130',
            'textColor': '#323130',
            'nodeTextColor': '#323130',
            'edgeLabelBackground': '#FFFFFF',
            'clusterBkg': '#F9F9F9',
            'clusterBorder': '#0078D4',
            'titleColor': '#0078D4',
            'actorBkg': '#FFFFFF',
            'actorBorder': '#0078D4',
            'actorTextColor': '#323130',
            'labelBackground': '#FFFFFF'
        }
    }
    tmp_config = tempfile.NamedTemporaryFile(
        suffix='.json', mode='w', delete=False, encoding='utf-8'
    )
    json.dump(config, tmp_config)
    tmp_config.close()
    _track_temp_path(tmp_config.name)
    return tmp_config.name


def _render_mermaid(mermaid_code: str) -> str:
    """Render Mermaid code to inline SVG or fallback."""
    try:
        normalized_code = _normalize_mermaid_branding(mermaid_code)
        config_path = _create_mermaid_config()

        # Write mermaid to temp file
        tmp_in = tempfile.NamedTemporaryFile(
            suffix='.mmd', mode='w', delete=False, encoding='utf-8'
        )
        tmp_in.write(normalized_code)
        tmp_in.close()
        _track_temp_path(tmp_in.name)

        tmp_out = tmp_in.name.replace('.mmd', '.png')
        _track_temp_path(tmp_out)

        result = subprocess.run(
            ['npx', '--yes', '@mermaid-js/mermaid-cli',
             '-i', tmp_in.name, '-o', tmp_out,
             '-e', 'png', '-s', '3',
             '-c', config_path,
             '-b', 'white', '-q'],
            capture_output=True, text=True, timeout=120
        )

        if result.returncode == 0 and os.path.exists(tmp_out):
            png_uri = Path(tmp_out).as_uri()
            return f'<div class="mermaid-diagram"><img src="{png_uri}" alt="Diagrama"></div>'
    except (subprocess.TimeoutExpired, FileNotFoundError, Exception) as e:
        print(f"    WARN  Mermaid render failed: {e}")

    return '<div class="mermaid-fallback">[Diagrama Mermaid]</div>'


def _cleanup_mermaid_temps():
    """Remove temporary mermaid files."""
    for f in _mermaid_temp_files:
        try:
            os.unlink(f)
        except OSError:
            pass
    _mermaid_temp_files.clear()


# ---------------------------------------------------------------------------
# Assemble full HTML document
# ---------------------------------------------------------------------------

def build_html(fm: dict, body: str) -> str:
    """Build complete HTML document."""
    title = fm.get('title', 'Untitled')
    desc = fm.get('description', '')
    date = str(fm.get('date', ''))
    version = fm.get('version', '1.0.0')
    client = fm.get('client', 'SERPRO')

    # Logo and photo URIs
    logo_color_path = os.path.join(ROOT_DIR, 'logos', 'logo-msft-github-color-black.png')
    logo_color_uri = Path(logo_color_path).as_uri() if os.path.exists(logo_color_path) else ''
    logo_white_path = os.path.join(ROOT_DIR, 'logos', 'logo-msft-github-white.png')
    logo_white_uri = Path(logo_white_path).as_uri() if os.path.exists(logo_white_path) else ''
    photo_path = os.path.join(ROOT_DIR, 'sources', 'images', 'paula-silva-photo.jpg')
    photo_uri = Path(photo_path).as_uri() if os.path.exists(photo_path) else ''
    title_img_path = os.path.join(ROOT_DIR, 'sources', 'images', 'cover-title-gradient.png')
    title_img_uri = Path(title_img_path).as_uri() if os.path.exists(title_img_path) else ''

    content, toc = body_to_html(body)

    # TOC with section colors
    toc_html = ''
    ms_colors = ['#F25022', '#7FBA00', '#00A4EF', '#FFB900']
    if toc:
        toc_html = '<div class="toc-page">\n<div class="toc-heading">Sumario</div>\n<ul class="toc">\n'
        for e in toc:
            cls = ' class="h3-item"' if e['level'] == 3 else ''
            color_idx = e.get('color', 0)
            color = ms_colors[color_idx % 4]
            if e['level'] == 2:
                num = f'<span class="toc-num" style="color:{color}">{e["num"]}.</span>'
            else:
                num = ''
            toc_html += f'<li{cls}><a href="#{e["id"]}">{num}{html_mod.escape(e["text"])}<span class="toc-dots"></span></a></li>\n'
        toc_html += '</ul>\n</div>\n'

    return f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<title>{html_mod.escape(title)}</title>
<style>{CSS}</style>
</head>
<body>

<span class="ss ss-title">{html_mod.escape(title)}</span>
<span class="ss ss-version">{html_mod.escape(version)}</span>
<span class="ss ss-date">{html_mod.escape(date)}</span>
<span class="ss ss-client">{html_mod.escape(client)}</span>

<div class="cover">
  <div class="cover-bar"></div>
  <div class="cover-hero">
    <div class="cover-logo"><img src="{logo_color_uri}" alt="Microsoft + GitHub"></div>
    <div class="cover-title"><img src="{title_img_uri}" alt="{html_mod.escape(title)}" style="max-width:100%;height:auto"></div>
    <div class="cover-subtitle">{html_mod.escape(desc)}</div>
    <div class="cover-dots">
      <span class="cover-dot" style="background:#F25022"></span>
      <span class="cover-dot" style="background:#7FBA00"></span>
      <span class="cover-dot" style="background:#00A4EF"></span>
      <span class="cover-dot" style="background:#FFB900"></span>
    </div>
    <div class="cover-info-strip">
      <div class="cover-info-item">
        <div class="cover-info-num" style="color:#0078D4">15</div>
        <div class="cover-info-label">Perfis</div>
      </div>
      <div class="cover-info-item">
        <div class="cover-info-num" style="color:#7FBA00">80+</div>
        <div class="cover-info-label">Funcionalidades</div>
      </div>
      <div class="cover-info-item">
        <div class="cover-info-num" style="color:#F25022">45+</div>
        <div class="cover-info-label">Produtos</div>
      </div>
      <div class="cover-info-item">
        <div class="cover-info-num" style="color:#FFB900">4</div>
        <div class="cover-info-label">Ondas</div>
      </div>
    </div>
    <div class="cover-speaker">
      <div class="cover-speaker-av"><img class="cover-speaker-photo" src="{photo_uri}" alt="Paula Silva"></div>
      <div class="cover-speaker-info">
        <div class="cover-speaker-name">Paula Silva</div>
        <div class="cover-speaker-title"><strong>Latam Leader, Software GBB</strong><br>Microsoft Americas<br>paulasilva@microsoft.com</div>
      </div>
    </div>
    <div class="cover-meta" style="margin-top:24pt">
      <strong>Preparado para:</strong> {html_mod.escape(client)} &middot;
      <strong>Data:</strong> {html_mod.escape(date)} &middot;
      <strong>Versão:</strong> {html_mod.escape(version)}
    </div>
  </div>
  <div class="cover-footer">
    <div class="cover-footer-bar"></div>
    <div class="cover-footer-text">{html_mod.escape(client)} — Confidencial — {html_mod.escape(date)}</div>
  </div>
</div>

{toc_html}

<div class="content">
{content}
</div>

<div class="closing">
  <div class="cover-bar"></div>
  <div class="closing-hero">
    <div class="cover-logo"><img src="{logo_color_uri}" alt="Microsoft + GitHub"></div>
    <div class="closing-thankyou">Obrigada!</div>
    <div class="closing-subtitle">Próximos passos e contato</div>
    <div class="closing-dots">
      <span class="cover-dot" style="background:#F25022"></span>
      <span class="cover-dot" style="background:#7FBA00"></span>
      <span class="cover-dot" style="background:#00A4EF"></span>
      <span class="cover-dot" style="background:#FFB900"></span>
    </div>
    <div class="cover-speaker">
      <div class="cover-speaker-av"><img class="cover-speaker-photo" src="{photo_uri}" alt="Paula Silva"></div>
      <div class="cover-speaker-info">
        <div class="cover-speaker-name">Paula Silva</div>
        <div class="cover-speaker-title"><strong>Latam Leader, Software GBB</strong><br>Microsoft Americas<br>paulasilva@microsoft.com</div>
      </div>
    </div>
    <div class="closing-meta">
      Este documento é confidencial e destinado exclusivamente ao uso interno de {html_mod.escape(client)}.<br>
      As informações refletem o estado atual dos produtos e serviços Microsoft e estão sujeitas a alterações.
    </div>
  </div>
  <div class="cover-footer">
    <div class="cover-footer-bar"></div>
    <div class="cover-footer-text">{html_mod.escape(client)} — Confidencial — {html_mod.escape(date)}</div>
  </div>
</div>

</body>
</html>"""


# ---------------------------------------------------------------------------
# PDF generation
# ---------------------------------------------------------------------------

def generate_pdf(md_path: str, pdf_path: str, save_html: bool = False):
    """Generate PDF from markdown via HTML+weasyprint."""
    global _current_base_dir
    _current_base_dir = os.path.dirname(os.path.abspath(md_path))

    fm = parse_frontmatter(md_path)
    body = parse_body(md_path)
    html_str = build_html(fm, body)

    if save_html:
        with open(pdf_path.replace('.pdf', '.html'), 'w', encoding='utf-8') as f:
            f.write(html_str)

    from weasyprint import HTML
    base_url = Path(_current_base_dir).as_uri() + '/'
    HTML(string=html_str, base_url=base_url).write_pdf(pdf_path)

    # Clean up temp mermaid files
    _cleanup_mermaid_temps()


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main():
    parser = argparse.ArgumentParser(description='Generate PDFs via HTML+weasyprint')
    parser.add_argument('--dry-run', action='store_true')
    parser.add_argument('--file', type=str, help='Slug filter')
    parser.add_argument('--force', action='store_true')
    parser.add_argument('--html', action='store_true', help='Save .html too')
    args = parser.parse_args()

    os.makedirs(PDF_DIR, exist_ok=True)

    md_files = list_active_mds(MD_DIR)
    if not md_files:
        print("No active markdown files found in output/md/")
        return

    ok = err = skipped = 0

    for md_path in md_files:
        slug, version, date = extract_slug_version_date(md_path)
        if args.file and args.file not in slug:
            continue

        pdf_name = output_filename(slug, version, date, 'pdf')

        # Preserve subdirectory structure from md/ in pdf/
        rel = os.path.relpath(os.path.dirname(md_path), MD_DIR)
        target_dir = os.path.join(PDF_DIR, rel) if rel != '.' else PDF_DIR
        os.makedirs(target_dir, exist_ok=True)
        pdf_path = os.path.join(target_dir, pdf_name)

        if os.path.exists(pdf_path) and not args.force:
            if not args.dry_run:
                skipped += 1
            continue

        if args.dry_run:
            print(f"  WOULD  {pdf_name}")
            continue

        try:
            generate_pdf(md_path, pdf_path, save_html=args.html)
            size_kb = os.path.getsize(pdf_path) / 1024
            print(f"  OK  {pdf_name} ({size_kb:.0f} KB)")
            ok += 1
        except Exception as e:
            print(f"  ERR  {pdf_name}: {e}")
            err += 1

    total = ok + err + skipped
    print(f"\nDone: {ok} generated, {err} errors, {skipped} skipped, {total} total")


if __name__ == '__main__':
    main()

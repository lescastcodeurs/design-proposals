#!/usr/bin/env python3
"""
Convert all manually written episode show notes from lescastcodeurs.com/_posts/
into static JSON files under design-proposals/data/ (zero external dependencies).

Outputs:
  - data/episodes-index.json     (all episodes metadata, newest first)
  - data/shownotes/<num>.json    (full rendered HTML + section TOC per episode)
"""
from __future__ import annotations

import glob
import html
import json
import os
import re
import unicodedata
from pathlib import Path

POSTS_DIR = Path("/Users/glaforge/Projects/lcc/lescastcodeurs.com/_posts")
CATALOG_PATH = Path("/Users/glaforge/Projects/lcc/transcripts/catalog.json")
OUT_DIR = Path("/Users/glaforge/Projects/lcc/design-proposals/data")
SHOWNOTES_DIR = OUT_DIR / "shownotes"
GITHUB_POSTS_BASE = "https://github.com/lescastcodeurs/lescastcodeurs.com/blob/main/_posts"
SITE_BASE = "https://lescastcodeurs.com"

MONTHS_FR = {
    1: "janvier", 2: "février", 3: "mars", 4: "avril",
    5: "mai", 6: "juin", 7: "juillet", 8: "août",
    9: "septembre", 10: "octobre", 11: "novembre", 12: "décembre",
}


def slugify(text: str) -> str:
    norm = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode("ascii")
    norm = re.sub(r"[^a-zA-Z0-9]+", "-", norm).strip("-").lower()
    return norm[:48] or "section"


def strip_html_tags(text: str) -> str:
    return re.sub(r"<[^>]+>", "", text).strip()


def format_duration_fr(seconds: int | float | None) -> str:
    if not seconds or seconds <= 0:
        return ""
    total_min = int(round(seconds / 60))
    hours = total_min // 60
    mins = total_min % 60
    if hours > 0:
        return f"{hours} h {mins:02d} min"
    return f"{mins} min"


def parse_frontmatter(raw: str) -> tuple[dict[str, str], str]:
    raw = raw.replace("\r\n", "\n")
    m_fm = re.match(r"^---[ \t]*\n(.*?)\n---[ \t]*\n", raw, re.DOTALL)
    if not m_fm:
        return {}, raw
    fm_block = m_fm.group(1)
    body = raw[m_fm.end():]
    meta: dict[str, str] = {}
    for line in fm_block.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = re.match(r"^([A-Za-z0-9_]+):\s*(.*)$", line)
        if m:
            key = m.group(1).strip()
            val = m.group(2).strip()
            # Strip trailing inline YAML comment outside quotes
            if val.startswith("'") and "'" in val[1:]:
                val = val[1:val.find("'", 1)].replace("''", "'")
            elif val.startswith('"') and '"' in val[1:]:
                val = val[1:val.find('"', 1)]
            else:
                val = re.sub(r"\s+#.*$", "", val)
            meta[key] = val.strip()
    return meta, body


def extract_short_title(title: str, ep_num: int) -> str:
    patterns = [
        rf"^LCC\s+{ep_num}\s*[-:]\s*",
        rf"^Les\s+Cast\s+Codeurs\s+(?:Podcast\s+)?[-:]?\s*[ÉéEe]pisode\s+{ep_num}\s*[-:]\s*",
        rf"^[ÉéEe]pisode\s+{ep_num}\s*[-:]\s*",
    ]
    for pat in patterns:
        cleaned = re.sub(pat, "", title, flags=re.IGNORECASE).strip()
        if cleaned and cleaned != title:
            return cleaned
    return title


def resolve_liquid_tags(text: str) -> str:
    def _link_repl(m: re.Match[str]) -> str:
        path = m.group(1).strip().lstrip("/")
        return f"{SITE_BASE}/{path}"

    text = re.sub(r"\{%\s*link\s+([^%]+?)\s*%\}", _link_repl, text)
    text = re.sub(r"\{%\s*post_url\s+([^%]+?)\s*%\}", f"{SITE_BASE}/", text)
    text = re.sub(r"\{%[^%]*%\}", "", text)
    text = re.sub(r"\{\{[^}]*\}\}", "", text)
    return text


def extract_ref_links(body: str) -> tuple[str, dict[str, str]]:
    refs: dict[str, str] = {}
    kept_lines: list[str] = []
    for line in body.splitlines():
        m = re.match(r"^\s*\[([^\]]+)\]:\s*(\S+)(?:\s+.*)?$", line)
        if m and m.group(2).startswith(("http://", "https://", "mailto:", "/")):
            refs[m.group(1).strip().lower()] = m.group(2).strip()
            continue
        kept_lines.append(line)
    return "\n".join(kept_lines), refs


def clean_inline_html_anchors(text: str) -> str:
    # Remove shields.io CFP badges wrapped inside <a> tags or standalone <img>
    text = re.sub(
        r'<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>\s*<img\s+[^>]*alt=["\']([^"\']*)["\'][^>]*>\s*</a>',
        lambda m: f"[{m.group(2) or 'Lien'}]({m.group(1)})",
        text,
        flags=re.IGNORECASE,
    )
    text = re.sub(r'<img\s+[^>]*alt=["\']([^"\']*)["\'][^>]*>', "", text, flags=re.IGNORECASE)
    text = re.sub(r'<script\b[^>]*>.*?</script>', "", text, flags=re.IGNORECASE | re.DOTALL)
    text = re.sub(r'<iframe\b[^>]*>.*?</iframe>', "", text, flags=re.IGNORECASE | re.DOTALL)
    text = re.sub(r'<a\s+[^>]*href=["\']([^"\']+)["\'][^>]*>(.*?)</a>', r"[\2](\1)", text, flags=re.IGNORECASE | re.DOTALL)
    return text


def safe_url(url: str) -> str:
    u = url.strip()
    if u.startswith(("http://", "https://", "mailto:")):
        return u
    if u.startswith("/"):
        return f"{SITE_BASE}{u}"
    return u


def format_inline(text: str, refs: dict[str, str]) -> str:
    text = resolve_liquid_tags(text)
    text = clean_inline_html_anchors(text)

    placeholders: list[str] = []

    def stash(html_frag: str) -> str:
        idx = len(placeholders)
        placeholders.append(html_frag)
        return f"\x00PH{idx}\x00"

    # Inline code `...`
    def _code_repl(m: re.Match[str]) -> str:
        return stash(f"<code>{html.escape(m.group(1))}</code>")

    text = re.sub(r"`([^`]+)`", _code_repl, text)

    # Markdown images ![alt](url) -> skip external badge images, keep plain alt only if meaningful
    def _img_repl(m: re.Match[str]) -> str:
        alt, url = m.group(1), m.group(2)
        if "img.shields.io" in url:
            return ""
        return stash(f'<a href="{html.escape(safe_url(url), quote=True)}" target="_blank" rel="noopener">{html.escape(alt or "Image")}</a>')

    text = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)", _img_repl, text)

    # Markdown inline links [label](url)
    def _link_repl(m: re.Match[str]) -> str:
        label = m.group(1).strip()
        url = safe_url(m.group(2).strip())
        # Recursively clean basic bold/italic inside link label
        label_html = html.escape(re.sub(r"\*\*([^*]+)\*\*", r"\1", label))
        if not label_html.strip():
            label_html = html.escape(url)
        return stash(f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{label_html}</a>')

    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)(?:\s+\"[^\"]*\")?\)", _link_repl, text)

    # Reference links [label][ref] or [label][]
    def _ref_repl(m: re.Match[str]) -> str:
        label = m.group(1).strip()
        ref_key = (m.group(2).strip() or label).lower()
        if ref_key in refs:
            url = safe_url(refs[ref_key])
            return stash(f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{html.escape(label)}</a>')
        return m.group(0)

    text = re.sub(r"\[([^\]]+)\]\[([^\]]*)\]", _ref_repl, text)

    # Autolinks <https://...>
    def _auto_repl(m: re.Match[str]) -> str:
        url = m.group(1).strip()
        display = re.sub(r"^https?://(?:www\.)?", "", url).rstrip("/")
        return stash(f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{html.escape(display)}</a>')

    text = re.sub(r"<(https?://[^>]+)>", _auto_repl, text)

    # Bare URLs not already stashed
    def _bare_repl(m: re.Match[str]) -> str:
        url = m.group(1)
        trailing = ""
        while url and url[-1] in ".,;:!?)":
            trailing = url[-1] + trailing
            url = url[:-1]
        display = re.sub(r"^https?://(?:www\.)?", "", url).rstrip("/")
        return stash(f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener">{html.escape(display)}</a>') + trailing

    text = re.sub(r"(https?://[^\s<>\"'\x00]+)", _bare_repl, text)

    # Escape remaining HTML (preserving <br> tags only)
    text = text.replace("<br />", "\x00BR\x00").replace("<br/>", "\x00BR\x00").replace("<br>", "\x00BR\x00")
    # Strip any leftover raw inline tags like <span> or </em>
    text = re.sub(r"</?(?:span|em|strong|b|i|div|p|small|u)\b[^>]*>", "", text, flags=re.IGNORECASE)
    text = html.escape(text)
    text = text.replace("\x00BR\x00", "<br>")

    # Bold & Italic
    text = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"__([^_]+)__", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<!\*)\*([^*\n]+)\*(?!\*)", r"<em>\1</em>", text)
    text = re.sub(r"(?<![A-Za-z0-9_])_([^_\n]+)_(?![A-Za-z0-9_])", r"<em>\1</em>", text)

    # Restore stashed HTML fragments (reverse order handles nested placeholders like `code` inside [link](url))
    for idx in range(len(placeholders) - 1, -1, -1):
        text = text.replace(f"\x00PH{idx}\x00", placeholders[idx])
    return text


def extract_preamble(body: str, refs: dict[str, str]) -> tuple[str, str, str]:
    """
    Extract (summary_plain, recorded_str, remaining_body).
    Only trims boilerplate intro / 'Enregistré le' / 'Téléchargement de l'épisode'
    that appears before the first ## heading.
    """
    lines = body.replace("\r\n", "\n").splitlines()
    first_h2 = len(lines)
    for i, line in enumerate(lines):
        if re.match(r"^##\s+", line):
            first_h2 = i
            break

    head_lines = lines[:first_h2]
    rest_lines = lines[first_h2:]

    # Group head_lines into blocks split by blank lines
    blocks: list[list[str]] = []
    cur: list[str] = []
    for line in head_lines:
        if not line.strip():
            if cur:
                blocks.append(cur)
                cur = []
        else:
            cur.append(line)
    if cur:
        blocks.append(cur)

    summary = ""
    recorded = ""
    kept_head: list[list[str]] = []

    for blk in blocks:
        joined = " ".join(l.strip() for l in blk).strip()
        low = joined.lower()
        if not recorded and re.match(r"^enregistr[ée]\s+le\s+", low):
            recorded = re.sub(r"^enregistr[ée]\s+le\s+", "", joined, flags=re.IGNORECASE).strip(" .")
            continue
        if (
            low.startswith("téléchargement de")
            or low.startswith("telechargement de")
            or low.startswith("télécharger ")
            or ("lescastcodeurs-episode-" in low and "mp3" in low and len(joined) < 350)
            or low.startswith("<iframe")
            or low.startswith("{% include")
            or low.startswith("![")
        ):
            continue
        if not summary and len(joined) > 25 and not joined.startswith(("#", "-", "*", ">")):
            # Convert inline markdown to plain text for clean header summary
            plain = format_inline(joined, refs)
            plain = strip_html_tags(plain)
            summary = html.unescape(plain)
            # If the intro block appears before any ## heading, keep it out of duplicated body
            if first_h2 < len(lines):
                continue
        kept_head.append(blk)

    rebuilt_head = "\n\n".join("\n".join(b) for b in kept_head)
    if rebuilt_head and rest_lines:
        remaining = rebuilt_head + "\n\n" + "\n".join(rest_lines)
    elif rest_lines:
        remaining = "\n".join(rest_lines)
    else:
        remaining = rebuilt_head

    return summary, recorded, remaining


def md_to_html(body: str, refs: dict[str, str]) -> tuple[str, list[dict[str, object]]]:
    lines = body.replace("\r\n", "\n").splitlines()
    out: list[str] = []
    sections: list[dict[str, object]] = []
    used_slugs: dict[str, int] = {}

    def make_id(text: str) -> str:
        base = slugify(text)
        cnt = used_slugs.get(base, 0) + 1
        used_slugs[base] = cnt
        return base if cnt == 1 else f"{base}-{cnt}"

    i = 0
    n = len(lines)

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Skip raw Jekyll comment / html iframe blocks
        if stripped.startswith("<iframe") or stripped.startswith("<script"):
            i += 1
            continue

        # Horizontal rule
        if re.match(r"^(?:---+|\*\*\*+|___+)$", stripped):
            out.append("<hr>")
            i += 1
            continue

        # Heading
        mh = re.match(r"^(#{1,6})\s+(.*)$", stripped)
        if mh:
            level = min(4, max(2, len(mh.group(1))))
            raw_text = mh.group(2).strip().rstrip("#").strip()
            plain = html.unescape(strip_html_tags(format_inline(raw_text, refs)))
            sec_id = make_id(plain)
            if level in (2, 3):
                sections.append({"id": sec_id, "level": level, "text": plain})
            out.append(f'<h{level} id="{sec_id}">{format_inline(raw_text, refs)}</h{level}>')
            i += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):
            code_lines: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            i += 1
            out.append(f'<pre><code>{html.escape(chr(10).join(code_lines))}</code></pre>')
            continue

        # Blockquote
        if stripped.startswith(">"):
            quote_lines: list[str] = []
            while i < n and lines[i].strip().startswith(">"):
                quote_lines.append(re.sub(r"^\s*>\s?", "", lines[i]))
                i += 1
            q_html, _ = md_to_html("\n".join(quote_lines), refs)
            out.append(f"<blockquote>{q_html}</blockquote>")
            continue

        # Lists (with simple nested indentation support)
        ml = re.match(r"^(\s*)([-*+]|\d+\.)\s+(.*)$", line)
        if ml:
            list_lines: list[tuple[int, str, str]] = []
            while i < n:
                cur = lines[i]
                if not cur.strip():
                    # Look ahead: continue list only if next non-empty line is also a list item
                    j = i + 1
                    while j < n and not lines[j].strip():
                        j += 1
                    if j < n and re.match(r"^(\s*)([-*+]|\d+\.)\s+", lines[j]):
                        i = j
                        continue
                    break
                m_item = re.match(r"^(\s*)([-*+]|\d+\.)\s+(.*)$", cur)
                if m_item:
                    indent = len(m_item.group(1).expandtabs(2))
                    tag = "ol" if m_item.group(2)[0].isdigit() else "ul"
                    list_lines.append((indent, tag, m_item.group(3)))
                    i += 1
                elif list_lines and (cur.startswith("  ") or cur.startswith("\t")):
                    # Continuation line of previous item
                    prev_ind, prev_tag, prev_txt = list_lines[-1]
                    list_lines[-1] = (prev_ind, prev_tag, prev_txt + " " + cur.strip())
                    i += 1
                else:
                    break

            out.append(render_nested_list(list_lines, refs))
            continue

        # Paragraph
        para_lines: list[str] = []
        while i < n:
            cur = lines[i]
            cs = cur.strip()
            if (
                not cs
                or re.match(r"^#{1,6}\s+", cs)
                or re.match(r"^(?:---+|\*\*\*+|___+)$", cs)
                or cs.startswith(">")
                or cs.startswith("```")
                or re.match(r"^(\s*)([-*+]|\d+\.)\s+", cur)
            ):
                break
            para_lines.append(cs)
            i += 1
        joined_html = "<br>".join(format_inline(pl, refs) for pl in para_lines)
        out.append(f"<p>{joined_html}</p>")

    return "\n".join(out), sections


def render_nested_list(items: list[tuple[int, str, str]], refs: dict[str, str]) -> str:
    if not items:
        return ""
    min_indent = min(it[0] for it in items)
    stack: list[tuple[int, str]] = []
    parts: list[str] = []
    open_li = False

    for indent, tag, text in items:
        norm_indent = indent - min_indent
        if not stack:
            parts.append(f"<{tag}>")
            stack.append((norm_indent, tag))
        elif norm_indent > stack[-1][0]:
            # Nest inside previous <li>
            parts.append(f"<{tag}>")
            stack.append((norm_indent, tag))
            open_li = False
        else:
            if open_li:
                parts.append("</li>")
                open_li = False
            while len(stack) > 1 and norm_indent < stack[-1][0]:
                _, closing_tag = stack.pop()
                parts.append(f"</{closing_tag}></li>")
            if stack and tag != stack[-1][1] and norm_indent == stack[-1][0]:
                _, closing_tag = stack.pop()
                parts.append(f"</{closing_tag}><{tag}>")
                stack.append((norm_indent, tag))

        parts.append(f"<li>{format_inline(text, refs)}")
        open_li = True

    if open_li:
        parts.append("</li>")
    while stack:
        _, closing_tag = stack.pop()
        parts.append(f"</{closing_tag}>")
        if stack:
            parts.append("</li>")
    return "".join(parts)


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    SHOWNOTES_DIR.mkdir(parents=True, exist_ok=True)

    # Clear any old generated shownotes files
    for old in SHOWNOTES_DIR.glob("*.json"):
        old.unlink()

    catalog_by_num: dict[int, dict] = {}
    if CATALOG_PATH.exists():
        cat = json.loads(CATALOG_PATH.read_text(encoding="utf-8"))
        for ep in cat.get("episodes", []):
            num = ep.get("episode_number")
            if num is not None:
                catalog_by_num[int(num)] = ep

    post_files = sorted(glob.glob(str(POSTS_DIR / "*.md")), reverse=True)
    raw_entries: list[dict] = []

    for fpath in post_files:
        fname = os.path.basename(fpath)
        text = Path(fpath).read_text(encoding="utf-8", errors="replace")
        meta, body = parse_frontmatter(text)
        ep_raw = meta.get("episode", "").strip()
        if not ep_raw.isdigit():
            continue

        yaml_num = int(ep_raw)
        # Skip short video announcement colliding with episode 25
        if fname == "2010-09-09-lepisode-25-usi-2010-en-video-est-arrive.md":
            continue

        # Fix known historical frontmatter typo on LCC 220 (labeled episode: 218 in YAML)
        fn_match = re.search(r"-lcc-(\d+)-", fname)
        ep_num = int(fn_match.group(1)) if (fn_match and int(fn_match.group(1)) != yaml_num and yaml_num == 218) else yaml_num

        dm = re.match(r"^(\d{4})-(\d{2})-(\d{2})-", fname)
        if dm:
            year = int(dm.group(1))
            date_fr = f"{dm.group(3)}/{dm.group(2)}/{dm.group(1)}"
            sort_date = f"{dm.group(1)}-{dm.group(2)}-{dm.group(3)}"
        else:
            year = 0
            date_fr = ""
            sort_date = ""

        raw_entries.append({
            "number": ep_num,
            "filename": fname,
            "meta": meta,
            "body": body,
            "year": year,
            "date_fr": date_fr,
            "sort_date": sort_date,
        })

    # Deduplicate safely (keep first = newest full entry if any collision remained)
    seen: set[int] = set()
    index_items: list[dict] = []

    for entry in raw_entries:
        num = entry["number"]
        if num in seen:
            continue
        seen.add(num)

        meta = entry["meta"]
        fname = entry["filename"]
        body_no_refs, refs = extract_ref_links(entry["body"])
        summary, recorded, remaining_body = extract_preamble(body_no_refs, refs)
        html_content, sections = md_to_html(remaining_body, refs)

        cat = catalog_by_num.get(num, {})
        title = meta.get("title") or cat.get("title") or f"LCC {num}"
        short_title = extract_short_title(title, num)
        duration_sec = int(cat.get("duration_seconds") or 0)
        duration_fr = format_duration_fr(duration_sec)
        mp3_url = (
            cat.get("audio_url")
            or f"https://traffic.libsyn.com/lescastcodeurs/LesCastCodeurs-Episode-{num}.mp3"
        )
        # Strip trailing ?dest-id query for clean public URL
        if "traffic.libsyn.com/secure/" in mp3_url:
            mp3_url = mp3_url.replace("traffic.libsyn.com/secure/", "traffic.libsyn.com/").split("?")[0]

        youtube_raw = meta.get("youtube", "").strip()
        youtube_id = ""
        if youtube_raw:
            ym = re.search(r"(?:v=|youtu\.be/)([A-Za-z0-9_-]{6,})", youtube_raw)
            youtube_id = ym.group(1) if ym else youtube_raw

        team_str = meta.get("team", "").strip()
        hosts = [h.strip() for h in team_str.split(",") if h.strip()] if team_str else []
        if not hosts and meta.get("author"):
            hosts = [meta["author"].strip()]

        if not summary:
            # Fallback to first paragraph plain text from rendered html
            pm = re.search(r"<p>(.*?)</p>", html_content, re.S)
            if pm:
                summary = html.unescape(strip_html_tags(pm.group(1)))[:280]

        source_url = f"{GITHUB_POSTS_BASE}/{fname}"

        index_items.append({
            "number": num,
            "title": title,
            "shortTitle": short_title,
            "date": entry["date_fr"],
            "sortDate": entry["sort_date"],
            "year": entry["year"],
            "recorded": recorded,
            "duration": duration_fr,
            "durationSec": duration_sec,
            "hosts": hosts,
            "youtube": youtube_id,
            "mp3": mp3_url,
            "summary": summary,
            "sourceFile": fname,
            "sourceUrl": source_url,
        })

        shownote_payload = {
            "number": num,
            "sourceFile": fname,
            "sourceUrl": source_url,
            "sections": sections,
            "html": html_content,
        }
        (SHOWNOTES_DIR / f"{num}.json").write_text(
            json.dumps(shownote_payload, ensure_ascii=False, separators=(",", ":")),
            encoding="utf-8",
        )

    index_items.sort(key=lambda x: (x["sortDate"], x["number"]), reverse=True)
    # Remove sortDate before writing compact index
    for item in index_items:
        item.pop("sortDate", None)

    index_path = OUT_DIR / "episodes-index.json"
    index_path.write_text(
        json.dumps(index_items, ensure_ascii=False, separators=(",", ":")),
        encoding="utf-8",
    )

    print(f"Generated {len(index_items)} episodes.")
    print(f"Index size: {index_path.stat().st_size:,} bytes")
    total_sn = sum(p.stat().st_size for p in SHOWNOTES_DIR.glob("*.json"))
    print(f"Show notes dir size: {total_sn:,} bytes ({len(list(SHOWNOTES_DIR.glob('*.json')))} files)")


if __name__ == "__main__":
    main()

import math
def chunk_text(text: str, max_chars: int = 1500):
    """
    Split by paragraphs but keep chunk <= max_chars.
    """
    paras = [p.strip() for p in text.split("\n") if p.strip()]
    chunks = []
    cur = ""
    for p in paras:
        if len(cur) + len(p) + 1 <= max_chars:
            cur += (p + "\n")
        else:
            if cur:
                chunks.append(cur.strip())
            if len(p) > max_chars:
                parts = math.ceil(len(p) / max_chars)
                for i in range(parts):
                    start = i * max_chars
                    chunks.append(p[start:start+max_chars].strip())
                cur = ""
            else:
                cur = p + "\n"
    if cur:
        chunks.append(cur.strip())
    return chunks

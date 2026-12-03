"""The key of a word picture: the first sense of an English or Spanish meaning, without articles, "to",
notes in brackets or what follows " · ". Same rule as idiomas/wordimg.js."""
import re, unicodedata
ART = re.compile(r'^(to |the |a |an |el |la |los |las |un |una |unos |unas |lo )', re.I)
def key(s):
    if not isinstance(s, str) or not s.strip(): return ''
    s = s.split(' · ')[0]
    s = re.sub(r'\([^)]*\)|\[[^\]]*\]', '', s)
    s = re.split(r'[;,/]', s)[0].strip().lower()
    s = ART.sub('', s).strip()
    s = re.sub(r'[¡!¿?.:"“”«»]', '', s).strip()
    return s if 0 < len(s) <= 30 else ''

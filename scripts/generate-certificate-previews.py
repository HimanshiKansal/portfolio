"""
Renders a JPEG preview for every certificate in public/certificates/.

The Certificates panel shows the actual document rather than a generic icon,
so each source file (PDF, JPG or PNG) needs two derived images:

    public/certificates/thumb/<name>.jpg   720px wide  — the grid
    public/certificates/full/<name>.jpg   1700px wide  — the lightbox

`certificatePreview()` in src/data/content.ts derives those paths from the
certificate's `credentialUrl`, so adding a credential is a two-step job:
drop the source file in public/certificates/, add its entry to `certificates`
in content.ts, then re-run this script.

    pip install pymupdf pillow
    python scripts/generate-certificate-previews.py
"""

import os
import sys

try:
    import fitz  # PyMuPDF
    from PIL import Image
except ImportError:
    sys.exit("Missing dependencies. Run: pip install pymupdf pillow")

SRC = os.path.join("public", "certificates")
SIZES = ((720, "thumb", 78), (1700, "full", 84))
SOURCE_EXTS = (".pdf", ".jpg", ".jpeg", ".png")


def render_pdf(path: str, width: int) -> "Image.Image":
    """First page only — that's the certificate itself."""
    with fitz.open(path) as doc:
        page = doc[0]
        zoom = width / page.rect.width
        pix = page.get_pixmap(matrix=fitz.Matrix(zoom, zoom), alpha=False)
        return Image.frombytes("RGB", (pix.width, pix.height), pix.samples)


def load_image(path: str, width: int) -> "Image.Image":
    img = Image.open(path).convert("RGB")
    if img.width > width:
        img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
    return img


def main() -> None:
    if not os.path.isdir(SRC):
        sys.exit(f"Not found: {SRC} (run this from the project root)")

    for width, folder, quality in SIZES:
        os.makedirs(os.path.join(SRC, folder), exist_ok=True)

    count = 0
    for name in sorted(os.listdir(SRC)):
        path = os.path.join(SRC, name)
        stem, ext = os.path.splitext(name)
        if not os.path.isfile(path) or ext.lower() not in SOURCE_EXTS:
            continue

        for width, folder, quality in SIZES:
            img = render_pdf(path, width) if ext.lower() == ".pdf" else load_image(path, width)
            if img.width > width:
                img = img.resize((width, round(img.height * width / img.width)), Image.LANCZOS)
            img.save(
                os.path.join(SRC, folder, stem + ".jpg"),
                "JPEG",
                quality=quality,
                optimize=True,
                progressive=True,
            )
        count += 1
        print(f"  {stem}")

    print(f"\nGenerated previews for {count} certificate(s).")


if __name__ == "__main__":
    main()

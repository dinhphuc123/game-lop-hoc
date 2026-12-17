import math
import os
import subprocess
import sys

ROOT = r"d:\app"
TEX_DIR = os.path.join(ROOT, "scripts", "tikz")
OUT_DIR = os.path.join(ROOT, "apps", "assets", "tikz")
os.makedirs(TEX_DIR, exist_ok=True)
os.makedirs(OUT_DIR, exist_ok=True)


def verify_math():
    """Kiểm chứng toán học tự động cho các câu tính toán trong Đề 02, 03, 04, 05."""
    # Đề 02
    assert (2 * (-1) + (-3) * 4 + 1 * 2) == -12, "De02 C8 dot product"
    assert (1 + 2 + 3) / 3 == 2 and (-2 + 5 + 0) / 3 == 1 and (3 - 1 + 4) / 3 == 2, "De02 C6 centroid"
    assert round(2 + (12 - 4) / ((12 - 4) + (12 - 10)) * 2, 1) == 3.6, "De02 C12 mode"
    assert 20 * 4 - 2.5 * (4 ** 2) == 40, "De02 Short C1"

    # Đề 03
    assert min(x + 4 / x for x in [1, 2, 3]) == 4, "De03 C2 min"
    assert round(math.hypot(0, -5, 5), 6) == round(5 * math.sqrt(2), 6), "De03 C6 norm"
    m = 1
    assert 2 * (m + 1) + m * 2 + (-1) * 6 == 0, "De03 C7 perp"
    assert math.hypot(5 - 2, 3 - (-1), 3 - 3) == 5, "De03 C9 dist AB"
    assert 30 - 22 == 8, "De03 C11 range"
    assert max(-(x ** 3) + 3 * (x ** 2) + 9 * x - 5 for x in [-2, -1, 2]) == 17, "De03 Short C1"

    # Đề 04
    assert (3 - 1) / 2 == 1 and (-1 + 5) / 2 == 2 and (4 + 2) / 2 == 3, "De04 C6 midpoint"
    assert 2 * 1 + (-1) * 4 + 3 * (-2) == -8, "De04 C7 dot"
    assert math.hypot(3, 0, -4) == 5, "De04 C10 norm"
    assert 170 - 150 == 20, "De04 C11 range"
    assert round(1.5 ** 2, 2) == 2.25, "De04 C12 variance"
    assert round(math.sqrt(30 ** 2 + 50 ** 2 + 2 * 30 * 50 * 0.5), 6) == 70, "De04 Short C2"

    # Đề 05
    assert min(x ** 3 - 3 * x + 4 for x in [0, 1, 2]) == 2, "De05 C4 min"
    assert math.hypot(2, -3, 6) == 7, "De05 C9 norm"
    assert 15 - 11 == 4, "De05 C11 range"
    assert round(math.sqrt(12.25), 2) == 3.5, "De05 C12 std"
    assert round(2 + math.sqrt(8 - 4), 6) == 4, "De05 Short C1"
    print("OK: Python verified all 21 mathematical assertions across De 02, 03, 04, 05!")


FIGURES = {
    "de02_c1_bbt": r"""\documentclass[border=4pt]{standalone}
\usepackage[utf8]{inputenc}
\usepackage{amsmath,amssymb}
\usepackage{tikz,tkz-tab}
\begin{document}
\begin{tikzpicture}
  \tkzTabInit[lgt=1.3,espcl=2.0]{$x$/0.8,$f'(x)$/0.8,$f(x)$/1.8}{$-\infty$,$-1$,$2$,$+\infty$}
  \tkzTabLine{,+,0,-,0,+,}
  \tkzTabVar{-/$-\infty$,+/$5$,-/$-2$,+/$+\infty$}
\end{tikzpicture}
\end{document}
""",
    "de02_c2_fprime": r"""\documentclass[border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{tikz}
\begin{document}
\begin{tikzpicture}[scale=0.85,>=stealth]
  \draw[->] (-2.4,0) -- (4.2,0) node[below] {$x$};
  \draw[->] (0,-2.4) -- (0,2.6) node[right] {$y$};
  \node[below left,font=\small] at (0,0) {$O$};
  \draw[very thick,blue!80!black,smooth,samples=120,domain=-1.95:3.45]
    plot (\x,{0.16*(\x+1)^2*(\x-1)*(\x-3)});
  \foreach \x/\lbl in {-1/-1,1/1,3/3} {
    \fill[red] (\x,0) circle (2.2pt);
    \node[below,font=\small] at (\x,-0.08) {$\lbl$};
  }
  \node[blue!80!black,font=\small] at (2.5,2.0) {$y=f'(x)$};
\end{tikzpicture}
\end{document}
""",
    "de02_c3_rational": r"""\documentclass[border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{tikz}
\begin{document}
\begin{tikzpicture}[scale=0.75,>=stealth]
  \clip (-3.2,-2.8) rectangle (4.8,5.2);
  \draw[->] (-3.0,0) -- (4.6,0) node[below] {$x$};
  \draw[->] (0,-2.6) -- (0,5.0) node[right] {$y$};
  \draw[dashed,red!80!black] (1,-2.6) -- (1,5.0);
  \draw[dashed,red!80!black] (-3.0,2) -- (4.6,2);
  \draw[very thick,blue!80!black,samples=100,domain=-2.9:0.42] plot (\x,{(2*\x+1)/(\x-1)});
  \draw[very thick,blue!80!black,samples=100,domain=1.58:4.5] plot (\x,{(2*\x+1)/(\x-1)});
  \fill[red] (0,-1) circle (2.2pt);
  \node[below left,font=\small] at (0,0) {$O$};
  \node[above left,font=\small] at (0,2) {$2$};
  \node[below right,font=\small] at (1,0) {$1$};
  \node[left,font=\small] at (0,-1) {$-1$};
\end{tikzpicture}
\end{document}
""",
    "de03_c1_cubic": r"""\documentclass[border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{tikz}
\begin{document}
\begin{tikzpicture}[scale=0.72,>=stealth]
  \clip (-1.6,-3.8) rectangle (3.6,2.8);
  \draw[->] (-1.4,0) -- (3.4,0) node[below] {$x$};
  \draw[->] (0,-3.6) -- (0,2.6) node[right] {$y$};
  \draw[very thick,blue!80!black,samples=100,domain=-1.15:3.15] plot (\x,{\x^3 - 3*\x^2 + 1});
  \draw[dashed,gray] (2,0) -- (2,-3) -- (0,-3);
  \fill[red] (0,1) circle (2.2pt);
  \fill[red] (2,-3) circle (2.2pt);
  \node[below left,font=\small] at (0,0) {$O$};
  \node[left,font=\small] at (0,1) {$1$};
  \node[above,font=\small] at (2,0) {$2$};
  \node[left,font=\small] at (0,-3) {$-3$};
\end{tikzpicture}
\end{document}
""",
    "de03_c3_oblique": r"""\documentclass[border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{tikz}
\begin{document}
\begin{tikzpicture}[scale=0.65,>=stealth]
  \clip (-4.6,-4.4) rectangle (3.4,5.4);
  \draw[->] (-4.4,0) -- (3.2,0) node[below] {$x$};
  \draw[->] (0,-4.2) -- (0,5.2) node[right] {$y$};
  \draw[dashed,red!80!black] (-1,-4.2) -- (-1,5.2);
  \draw[dashed,red!80!black,domain=-4.4:3.0] plot (\x,{\x+1});
  \draw[very thick,blue!80!black,samples=100,domain=-4.3:-1.25] plot (\x,{(\x*\x+2*\x+2)/(\x+1)});
  \draw[very thick,blue!80!black,samples=100,domain=-0.75:3.0] plot (\x,{(\x*\x+2*\x+2)/(\x+1)});
  \fill[red] (0,2) circle (2.2pt);
  \fill[red] (-2,-2) circle (2.2pt);
  \node[below right,font=\small] at (0,0) {$O$};
  \node[right,font=\small] at (0,2) {$2$};
  \node[below left,font=\small] at (-1,0) {$-1$};
  \node[above,font=\small] at (-2,0) {$-2$};
\end{tikzpicture}
\end{document}
""",
    "de04_c4_cubic": r"""\documentclass[border=4pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{tikz}
\begin{document}
\begin{tikzpicture}[scale=0.72,>=stealth]
  \clip (-2.5,-2.4) rectangle (2.6,4.2);
  \draw[->] (-2.3,0) -- (2.4,0) node[below] {$x$};
  \draw[->] (0,-2.2) -- (0,4.0) node[right] {$y$};
  \draw[very thick,blue!80!black,samples=100,domain=-2.05:2.05] plot (\x,{\x^3 - 3*\x + 1});
  \draw[dashed,gray] (-1,0) -- (-1,3) -- (0,3);
  \draw[dashed,gray] (1,0) -- (1,-1) -- (0,-1);
  \fill[red] (-1,3) circle (2.2pt);
  \fill[red] (0,1) circle (2.2pt);
  \fill[red] (1,-1) circle (2.2pt);
  \node[below left,font=\small] at (0,0) {$O$};
  \node[right,font=\small] at (0,3) {$3$};
  \node[right,font=\small] at (0,1) {$1$};
  \node[left,font=\small] at (0,-1) {$-1$};
  \node[below,font=\small] at (-1,0) {$-1$};
  \node[above,font=\small] at (1,0) {$1$};
\end{tikzpicture}
\end{document}
"""
}


def build_svgs():
    for name, code in FIGURES.items():
        tex_path = os.path.join(TEX_DIR, f"{name}.tex")
        pdf_path = os.path.join(TEX_DIR, f"{name}.pdf")
        svg_path = os.path.join(OUT_DIR, f"{name}.svg")
        with open(tex_path, "w", encoding="utf-8") as f:
            f.write(code)
        r1 = subprocess.run(
            ["pdflatex", "-interaction=nonstopmode", "-halt-on-error", f"{name}.tex"],
            cwd=TEX_DIR, capture_output=True, text=True
        )
        if r1.returncode != 0:
            print(f"FAIL pdflatex {name}:\n{r1.stdout[-600:]}")
            sys.exit(1)
        r2 = subprocess.run(
            ["dvisvgm", "--pdf", "--no-fonts", "-o", svg_path, pdf_path],
            cwd=TEX_DIR, capture_output=True, text=True
        )
        if r2.returncode != 0 or not os.path.exists(svg_path):
            print(f"FAIL dvisvgm {name}:\n{r2.stderr}")
            sys.exit(1)
        print(f"OK SVG: apps/assets/tikz/{name}.svg ({os.path.getsize(svg_path)} bytes)")


if __name__ == "__main__":
    verify_math()
    build_svgs()

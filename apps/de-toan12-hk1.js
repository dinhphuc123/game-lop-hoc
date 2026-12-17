// Trọn bộ 4 Đề Kiểm Tra Cuối Học Kì I — Toán 12 (KNTT) — Đủ 12 câu TNKQ/đề (48 câu) + KaTeX + SVG
// GV. Phúc · Trường PTDTNT THPT Bình Thuận
(function () {
  const freqTable = (h1, h2, cols, vals) =>
    `<table style="margin:8px auto;border-collapse:collapse;font-size:13px;background:#fff">
      <tr><th style="border:1px solid #cbd5e1;padding:6px 10px;background:#f1f5f9">${h1}</th>${cols.map(c => `<th style="border:1px solid #cbd5e1;padding:6px 10px">${c}</th>`).join("")}</tr>
      <tr><th style="border:1px solid #cbd5e1;padding:6px 10px;background:#f1f5f9">${h2}</th>${vals.map(v => `<td style="border:1px solid #cbd5e1;padding:6px 10px;text-align:center;font-weight:700">${v}</td>`).join("")}</tr>
    </table>`;

  const tikzImg = (name, alt) =>
    `<img src="assets/tikz/${name}.svg" alt="${alt}" style="max-width:360px;width:100%;height:auto;display:block;margin:8px auto;background:#fff;padding:8px;border:1px solid #e2e8f0;border-radius:12px" />`;

  const SVG_DE02_C1 = tikzImg("de02_c1_bbt", "Bảng biến thiên (tkz-tab)");
  const SVG_DE02_C2 = tikzImg("de02_c2_fprime", "Đồ thị y = f'(x) (TikZ)");
  const SVG_DE02_C3 = tikzImg("de02_c3_rational", "Đồ thị hàm phân thức (TikZ)");
  const SVG_DE03_C1 = tikzImg("de03_c1_cubic", "Đồ thị cực trị (TikZ)");
  const SVG_DE03_C3 = tikzImg("de03_c3_oblique", "Đồ thị tiệm cận xiên (TikZ)");
  const SVG_DE04_C4 = tikzImg("de04_c4_cubic", "Đồ thị hàm bậc ba (TikZ)");

  window.DE_TOAN12_HK1 = [
    {
      id: "toan12-hk1-de02",
      title: "Toán 12 HK1 — Đề số 02 (Mã 102)",
      mcq: [
        { prompt: "Cho hàm số $y = f(x)$ có bảng biến thiên như sau. Hàm số đã cho đồng biến trên khoảng nào dưới đây?", visual: SVG_DE02_C1, math: "f'(x) > 0", options: ["$(-\\infty;-1) \\cup (2;+\\infty)$", "$(-1; 2)$", "$(2; +\\infty)$", "$(-2; 5)$"], correctIndex: 2, explain: "f'(x) > 0 trên từng khoảng (-∞; -1) và (2; +∞). Chọn C." },
        { prompt: "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có đồ thị hàm đạo hàm $y = f'(x)$ như hình vẽ. Số điểm cực trị của hàm số $y = f(x)$ là:", visual: SVG_DE02_C2, math: "y = f'(x)", options: ["$3$", "$1$", "$4$", "$2$"], correctIndex: 3, explain: "Đồ thị f'(x) tiếp xúc Ox tại x=-1 (không đổi dấu), cắt và đổi dấu tại x=1, x=3 ⇒ có 2 cực trị. Chọn D." },
        { prompt: "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?", visual: SVG_DE02_C3, math: "y = \\dfrac{ax+b}{cx+d}", options: ["$y = \\dfrac{2x - 1}{x - 1}$", "$y = \\dfrac{2x + 1}{x - 1}$", "$y = \\dfrac{2x + 1}{x + 1}$", "$y = \\dfrac{x + 1}{x - 1}$"], correctIndex: 1, explain: "TCĐ x = 1, TCN y = 2 và cắt Oy tại (0; -1) ⇒ y = (2x+1)/(x-1). Chọn B." },
        { prompt: "Tọa độ tâm đối xứng của đồ thị hàm số $y = \\dfrac{2x - 3}{x + 2}$ là:", math: "y = \\dfrac{2x - 3}{x + 2}", options: ["$I(-2; 2)$", "$I(2; -2)$", "$I(-2; -3)$", "$I(2; 2)$"], correctIndex: 0, explain: "TCĐ x = -2 và TCN y = 2 nên tâm đối xứng I(-2; 2)." },
        { prompt: "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3; -2; 5)$ lên mặt phẳng $(Oxz)$ có tọa độ là:", math: "M(3;-2;5) \\to (Oxz)", options: ["$(3; -2; 0)$", "$(3; 0; 5)$", "$(0; -2; 5)$", "$(3; 2; 5)$"], correctIndex: 1, explain: "Hình chiếu lên (Oxz) giữ x, z và cho y = 0: (3; 0; 5)." },
        { prompt: "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(1;-2;3)$, $B(2;5;-1)$, $C(3;0;4)$. Tọa độ trọng tâm $G$ là:", math: "G = \\dfrac{A+B+C}{3}", options: ["$G(6; 3; 6)$", "$G(3; 1; 2)$", "$G(2; 1; 2)$", "$G(2; 3; 2)$"], correctIndex: 2, explain: "G((1+2+3)/3; (-2+5+0)/3; (3-1+4)/3) = (2; 1; 2)." },
        { prompt: "Cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\\overrightarrow{AC}$ và $\\overrightarrow{A'D}$ bằng:", math: "(\\overrightarrow{AC}, \\overrightarrow{A'D})", options: ["$90^\\circ$", "$45^\\circ$", "$120^\\circ$", "$60^\\circ$"], correctIndex: 3, explain: "A'D = B'C và tam giác ACB' đều nên góc bằng 60°." },
        { prompt: "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2; -3; 1)$ và $\\vec{v} = (-1; 4; 2)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:", math: "\\vec{u}\\cdot\\vec{v}", options: ["$-12$", "$12$", "$-16$", "$-8$"], correctIndex: 0, explain: "u·v = 2(-1) + (-3)(4) + 1(2) = -12." },
        { prompt: "Trong không gian $Oxyz$, điểm đối xứng với $A(-2; 5; 3)$ qua mặt phẳng $(Oxy)$ có tọa độ là:", math: "A(-2;5;3) \\leftrightarrow (Oxy)", options: ["$(2; 5; -3)$", "$(2; -5; 3)$", "$(-2; -5; 3)$", "$(-2; 5; -3)$"], correctIndex: 3, explain: "Đối xứng qua (Oxy) đổi dấu z: (-2; 5; -3)." },
        { prompt: "Cho hình chóp $S.ABC$. Tổng ba vectơ $\\overrightarrow{SA} + \\overrightarrow{AB} + \\overrightarrow{BC}$ bằng:", math: "\\overrightarrow{SA}+\\overrightarrow{AB}+\\overrightarrow{BC}", options: ["$\\overrightarrow{CS}$", "$\\overrightarrow{SC}$", "$\\overrightarrow{SB}$", "$\\overrightarrow{AC}$"], correctIndex: 1, explain: "Quy tắc 3 điểm liên tiếp: SA + AB + BC = SC." },
        { prompt: "Phát biểu nào sau đây là đúng về các số đặc trưng đo mức độ phân tán của mẫu số liệu ghép nhóm?", math: "\\Delta_Q = Q_3 - Q_1", options: ["Khoảng tứ phân vị không bị ảnh hưởng bởi giá trị bất thường.", "Độ lệch chuẩn luôn nhỏ hơn phương sai.", "Khoảng biến thiên không bị ảnh hưởng bởi giá trị bất thường.", "Mẫu càng phân tán thì phương sai càng gần 0."], correctIndex: 0, explain: "Khoảng tứ phân vị chỉ phụ thuộc 50% số liệu ở giữa." },
        { prompt: "Bảng tần số ghép nhóm ghi lại số giờ đọc sách mỗi tuần của $32$ học sinh. Mốt $M_o$ của mẫu số liệu này bằng:", visual: freqTable("Số giờ", "Số học sinh", ["[0; 2)", "[2; 4)", "[4; 6)", "[6; 8)"], [4, 12, 10, 6]), math: "M_o", options: ["$3,2$", "$3,0$", "$3,6$", "$3,8$"], correctIndex: 2, explain: "Nhóm [2;4) có tần số lớn nhất 12 ⇒ M_o = 2 + (12-4)/((12-4)+(12-10))·2 = 3,6." }
      ],
      tf: {
        prompt: "Nồng độ thuốc trong máu sau t giờ (t ≥ 0) là:",
        math: "C(t) = \\dfrac{4t}{t^2 + 4}",
        statements: [
          { text: "Tại thời điểm vừa tiêm (t = 0), nồng độ thuốc bằng 0 mg/lít.", isTrue: true },
          { text: "Nồng độ thuốc tăng liên tục trong khoảng từ 0 giờ đến 2 giờ.", isTrue: true },
          { text: "Nồng độ thuốc đạt giá trị lớn nhất bằng 2 mg/lít.", isTrue: false },
          { text: "Đường thẳng y = 0 là tiệm cận ngang khi t → +∞.", isTrue: true }
        ],
        hint: "C'(t) = 4(4-t²)/(t²+4)² = 0 ⇔ t = 2; giá trị lớn nhất là C(2) = 1 mg/lít."
      },
      short: {
        prompt: "Ô tô đạp phanh có quãng đường s(t) = 20t - 2,5t² (m). Quãng đường đến khi dừng hẳn (m) là:",
        math: "s(t) = 20t - 2,5t^2",
        answer: "40",
        hint: "v(t) = s'(t) = 20 - 5t = 0 ⇔ t = 4s ⇒ s(4) = 40 m."
      }
    },
    {
      id: "toan12-hk1-de03",
      title: "Toán 12 HK1 — Đề số 03 (Mã 103)",
      mcq: [
        { prompt: "Cho hàm số $y = f(x)$ có đồ thị như hình vẽ. Giá trị cực tiểu của hàm số đã cho bằng:", visual: SVG_DE03_C1, math: "y_{CT}", options: ["$2$", "$1$", "$0$", "$-3$"], correctIndex: 3, explain: "Điểm cực tiểu là (2; -3) nên giá trị cực tiểu y_CT = -3. Chọn D." },
        { prompt: "Giá trị nhỏ nhất của hàm số $y = x + \\dfrac{4}{x}$ trên đoạn $[1; 3]$ bằng:", math: "y = x + \\dfrac{4}{x}", options: ["$5$", "$\\dfrac{13}{3}$", "$4$", "$2$"], correctIndex: 2, explain: "y' = 1 - 4/x² = 0 ⇔ x = 2 ⇒ y(2) = 4 là GTNN." },
        { prompt: "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?", visual: SVG_DE03_C3, math: "y = \\dfrac{ax^2+bx+c}{dx+e}", options: ["$y = \\dfrac{x^2 + 2x + 2}{x + 1}$", "$y = \\dfrac{x^2 + 2x + 2}{x - 1}$", "$y = \\dfrac{x^2 - 2x + 2}{x + 1}$", "$y = \\dfrac{-x^2 - 2x - 2}{x + 1}$"], correctIndex: 0, explain: "TCĐ x = -1, TCX y = x + 1 và qua (0; 2). Chọn A." },
        { prompt: "Hàm số $y = x e^{-x}$ đạt cực đại tại điểm nào sau đây?", math: "y = x e^{-x}", options: ["$x = 0$", "$x = 1$", "$x = e$", "$x = -1$"], correctIndex: 1, explain: "y' = (1 - x)e^(-x) đổi dấu từ + sang - qua x = 1." },
        { prompt: "Trong không gian $Oxyz$, điểm đối xứng với $M(2; -3; 4)$ qua trục $Oy$ có tọa độ là:", math: "M(2;-3;4) \\leftrightarrow Oy", options: ["$(-2; -3; -4)$", "$(0; -3; 0)$", "$(-2; 3; -4)$", "$(2; 3; 4)$"], correctIndex: 0, explain: "Đối xứng qua Oy giữ nguyên y, đổi dấu x và z: (-2; -3; -4)." },
        { prompt: "Trong không gian $Oxyz$, cho $\\vec{u} = (1; -2; 2)$ và $\\vec{v} = (2; 1; -1)$. Độ dài $\\vec{w} = 2\\vec{u} - \\vec{v}$ bằng:", math: "|\\vec{w}| = |2\\vec{u} - \\vec{v}|", options: ["$10$", "$5\\sqrt{2}$", "$\\sqrt{10}$", "$5\\sqrt{3}$"], correctIndex: 1, explain: "w = (0; -5; 5) ⇒ |w| = √50 = 5√2." },
        { prompt: "Trong không gian $Oxyz$, cho $\\vec{a} = (2; m; -1)$ và $\\vec{b} = (m + 1; 2; 6)$. Giá trị $m$ để $\\vec{a} \\perp \\vec{b}$ là:", math: "\\vec{a} \\perp \\vec{b}", options: ["$m = 2$", "$m = -1$", "$m = 1$", "$m = 3$"], correctIndex: 2, explain: "a·b = 2(m+1) + 2m - 6 = 0 ⇔ m = 1." },
        { prompt: "Trong không gian $Oxyz$, vectơ $\\vec{w} = -\\vec{i} + 4\\vec{j} - 2\\vec{k}$ có tọa độ là:", math: "\\vec{w} = -\\vec{i} + 4\\vec{j} - 2\\vec{k}", options: ["$(4; -1; -2)$", "$(1; 4; -2)$", "$(-1; -4; 2)$", "$(-1; 4; -2)$"], correctIndex: 3, explain: "Hệ số của i, j, k lần lượt là (-1; 4; -2)." },
        { prompt: "Trong không gian $Oxyz$, cho hai điểm $A(2; -1; 3)$ và $B(5; 3; 3)$. Độ dài đoạn thẳng $AB$ bằng:", math: "AB = |\\overrightarrow{AB}|", options: ["$7$", "$5$", "$25$", "$\\sqrt{13}$"], correctIndex: 1, explain: "AB = (3; 4; 0) ⇒ AB = 5." },
        { prompt: "Cho hình bình hành $ABCD$ trong không gian. Đẳng thức vectơ nào sau đây đúng?", math: "ABCD", options: ["$\\overrightarrow{BA}+\\overrightarrow{BC}=\\overrightarrow{AC}$", "$\\overrightarrow{AB}+\\overrightarrow{AC}=\\overrightarrow{AD}$", "$\\overrightarrow{AB}-\\overrightarrow{AD}=\\overrightarrow{AC}$", "$\\overrightarrow{AB}+\\overrightarrow{AD}=\\overrightarrow{AC}$"], correctIndex: 3, explain: "Quy tắc hình bình hành: AB + AD = AC." },
        { prompt: "Thời gian chạy cự li $200\\text{ m}$ của $30$ vận động viên cho ở bảng sau. Khoảng biến thiên của mẫu số liệu bằng:", visual: freqTable("Thời gian (giây)", "Số VĐV", ["[22; 24)", "[24; 26)", "[26; 28)", "[28; 30)"], [4, 12, 10, 4]), math: "R = 30 - 22", options: ["$10$", "$6$", "$8$", "$12$"], correctIndex: 2, explain: "Khoảng biến thiên R = 30 - 22 = 8 (giây)." },
        { prompt: "Nếu cộng thêm $5$ vào tất cả đầu mút của mỗi nhóm (giữ nguyên tần số) thì đại lượng nào không thay đổi?", math: "x_i' = x_i + 5", options: ["Phương sai.", "Số trung bình.", "Trung vị.", "Tứ phân vị thứ nhất."], correctIndex: 0, explain: "Tịnh tiến không làm đổi phương sai s²." }
      ],
      tf: {
        prompt: "Chi phí trung bình sản xuất x sản phẩm (x ≥ 1) là:",
        math: "\\overline{C}(x) = \\dfrac{0,02x^2 + 4x + 50}{x}",
        statements: [
          { text: "Chi phí trung bình là C̄(x) = 0,02x + 4 + 50/x.", isTrue: true },
          { text: "Khi sản xuất 10 sản phẩm, chi phí trung bình là 9,2 triệu đồng.", isTrue: true },
          { text: "Chi phí trung bình nhỏ nhất khi sản xuất đúng 50 sản phẩm, bằng 6 triệu đồng.", isTrue: true },
          { text: "Tăng từ 50 lên 100 sản phẩm thì chi phí trung bình tiếp tục giảm.", isTrue: false }
        ],
        hint: "C̄'(x) = 0,02 - 50/x² = 0 ⇔ x = 50; trên (50; +∞) hàm tăng."
      },
      short: {
        prompt: "Tìm giá trị lớn nhất của hàm số y = -x³ + 3x² + 9x - 5 trên đoạn [-2; 2]:",
        math: "y = -x^3 + 3x^2 + 9x - 5",
        answer: "17",
        hint: "Tính y(-2)=-3, y(-1)=-10, y(2)=17 ⇒ max = 17."
      }
    },
    {
      id: "toan12-hk1-de04",
      title: "Toán 12 HK1 — Đề số 04 (Mã 104)",
      mcq: [
        { prompt: "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = x(x - 3)$ với mọi $x \\in \\mathbb{R}$. Hàm số nghịch biến trên khoảng nào?", math: "f'(x) = x(x - 3)", options: ["$(0; 3)$", "$(-\\infty; 0)$", "$(3; +\\infty)$", "$(-3; 0)$"], correctIndex: 0, explain: "f'(x) < 0 ⇔ 0 < x < 3." },
        { prompt: "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = (x - 1)(x + 2)^2(x - 4)$. Số điểm cực trị của hàm số là:", math: "f'(x) = (x-1)(x+2)^2(x-4)", options: ["$3$", "$1$", "$2$", "$4$"], correctIndex: 2, explain: "Nghiệm kép x = -2 không đổi dấu; 2 nghiệm đơn x = 1, 4 ⇒ 2 cực trị." },
        { prompt: "Đường tiệm cận đứng của đồ thị hàm số $y = \\dfrac{4x + 1}{2x - 6}$ có phương trình là:", math: "y = \\dfrac{4x + 1}{2x - 6}", options: ["$x = 2$", "$y = 2$", "$x = -3$", "$x = 3$"], correctIndex: 3, explain: "2x - 6 = 0 ⇔ x = 3." },
        { prompt: "Đường cong trong hình vẽ là đồ thị của hàm số nào dưới đây?", visual: SVG_DE04_C4, math: "y = ax^3+bx^2+cx+d", options: ["$y = -x^3 + 3x + 1$", "$y = x^3 - 3x + 1$", "$y = x^3 + 3x + 1$", "$y = x^3 - 3x - 1$"], correctIndex: 1, explain: "Nhánh phải đi lên (a > 0), cắt Oy tại (0; 1) và có cực đại (-1; 3). Chọn B." },
        { prompt: "Trong không gian, gọi $I$ là trung điểm $AB$. Với mọi điểm $C$, đẳng thức vectơ nào đúng?", math: "I\\text{ là trung điểm }AB", options: ["$\\overrightarrow{CA}+\\overrightarrow{CB}=\\overrightarrow{CI}$", "$\\overrightarrow{CA}+\\overrightarrow{CB}=\\overrightarrow{AB}$", "$\\overrightarrow{CA}+\\overrightarrow{CB}=2\\overrightarrow{CI}$", "$\\overrightarrow{CA}-\\overrightarrow{CB}=2\\overrightarrow{CI}$"], correctIndex: 2, explain: "Tính chất trung điểm: CA + CB = 2CI." },
        { prompt: "Trong không gian $Oxyz$, cho $A(3; -1; 4)$ và $B(-1; 5; 2)$. Trung điểm $M$ của $AB$ có tọa độ là:", math: "M = \\dfrac{A + B}{2}", options: ["$(2; 4; 6)$", "$(1; 2; 3)$", "$(-2; 3; -1)$", "$(1; 3; 3)$"], correctIndex: 1, explain: "M = ((3-1)/2; (-1+5)/2; (4+2)/2) = (1; 2; 3)." },
        { prompt: "Trong không gian $Oxyz$, cho $\\vec{u} = (2; -1; 3)$ và $\\vec{v} = (1; 4; -2)$. Tích vô hướng $\\vec{u}\\cdot\\vec{v}$ bằng:", math: "\\vec{u}\\cdot\\vec{v}", options: ["$-8$", "$8$", "$-4$", "$12$"], correctIndex: 0, explain: "u·v = 2 - 4 - 6 = -8." },
        { prompt: "Trong không gian $Oxyz$, cho $A(1; -2; 4)$ và $B(4; 2; 4)$. Tọa độ của vectơ $\\overrightarrow{BA}$ là:", math: "\\overrightarrow{BA} = A - B", options: ["$(-3; 4; 0)$", "$(3; 4; 0)$", "$(5; 0; 8)$", "$(-3; -4; 0)$"], correctIndex: 3, explain: "BA = (1-4; -2-2; 4-4) = (-3; -4; 0)." },
        { prompt: "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $N(5; -3; 2)$ lên trục $Ox$ có tọa độ là:", math: "N(5;-3;2) \\to Ox", options: ["$(0; -3; 2)$", "$(5; 0; 0)$", "$(5; -3; 0)$", "$(0; 0; 2)$"], correctIndex: 1, explain: "Hình chiếu lên Ox là (5; 0; 0)." },
        { prompt: "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a} = (3; 0; -4)$ bằng:", math: "|\\vec{a}|", options: ["$5$", "$7$", "$25$", "$\\sqrt{7}$"], correctIndex: 0, explain: "|a| = √(9 + 0 + 16) = 5." },
        { prompt: "Chiều cao (cm) của $30$ học sinh lớp 12C cho ở bảng sau. Khoảng biến thiên của mẫu số liệu bằng:", visual: freqTable("Chiều cao (cm)", "Số học sinh", ["[150; 155)", "[155; 160)", "[160; 165)", "[165; 170)"], [4, 8, 12, 6]), math: "R = 170 - 150", options: ["$15$", "$25$", "$10$", "$20$"], correctIndex: 3, explain: "Khoảng biến thiên R = 170 - 150 = 20 (cm)." },
        { prompt: "Một mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $1,5$. Phương sai của mẫu số liệu đó bằng:", math: "s = 1,5", options: ["$3,0$", "$1,25$", "$2,25$", "$2,5$"], correctIndex: 2, explain: "Phương sai s² = 1,5² = 2,25." }
      ],
      tf: {
        prompt: "Cho hàm số bậc ba:",
        math: "y = x^3 - 3x^2 - 9x + 11",
        statements: [
          { text: "Đạo hàm của hàm số là f'(x) = 3x² - 6x - 9.", isTrue: true },
          { text: "Hàm số đồng biến trên khoảng (-1; 3).", isTrue: false },
          { text: "Giá trị cực đại của hàm số bằng 16.", isTrue: true },
          { text: "Giá trị lớn nhất của hàm số trên [-2; 4] bằng 15.", isTrue: false }
        ],
        hint: "Max trên [-2;4] là f(-1) = 16."
      },
      short: {
        prompt: "Hai lực F1 = 30 N, F2 = 50 N tác dụng vào O với góc 60°. Độ lớn hợp lực (N) bằng:",
        math: "|\\vec{F}_1 + \\vec{F}_2|",
        answer: "70",
        hint: "F² = 30² + 50² + 2·30·50·cos60° = 4900 ⇒ F = 70 N."
      }
    },
    {
      id: "toan12-hk1-de05",
      title: "Toán 12 HK1 — Đề số 05 (Mã 105)",
      mcq: [
        { prompt: "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = (x + 1)(x - 4)$ với mọi $x \\in \\mathbb{R}$. Hàm số nghịch biến trên khoảng nào?", math: "f'(x) = (x+1)(x-4)", options: ["$(-\\infty; -1)$", "$(-1; 4)$", "$(4; +\\infty)$", "$(-4; 1)$"], correctIndex: 1, explain: "f'(x) < 0 ⇔ -1 < x < 4." },
        { prompt: "Điểm cực tiểu của hàm số $y = x^3 - 12x + 5$ là:", math: "y = x^3 - 12x + 5", options: ["$x = -2$", "$x = -11$", "$x = 21$", "$x = 2$"], correctIndex: 3, explain: "y' = 3x² - 12 = 0 ⇔ x = ±2; y''(2) = 12 > 0 ⇒ cực tiểu tại x = 2." },
        { prompt: "Đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{5x - 1}{2x + 3}$ có phương trình là:", math: "y = \\dfrac{5x - 1}{2x + 3}", options: ["$y = \\dfrac{5}{2}$", "$y = -\\dfrac{3}{2}$", "$x = \\dfrac{5}{2}$", "$y = -\\dfrac{1}{3}$"], correctIndex: 0, explain: "TCN y = 5/2." },
        { prompt: "Giá trị nhỏ nhất của hàm số $y = x^3 - 3x + 4$ trên đoạn $[0; 2]$ bằng:", math: "y = x^3 - 3x + 4", options: ["$4$", "$6$", "$2$", "$0$"], correctIndex: 2, explain: "y(0)=4, y(1)=2, y(2)=6 ⇒ min = 2." },
        { prompt: "Với ba điểm bất kỳ $A, B, C$ trong không gian, hiệu hai vectơ $\\overrightarrow{AB} - \\overrightarrow{AC}$ bằng:", math: "\\overrightarrow{AB} - \\overrightarrow{AC}", options: ["$\\overrightarrow{BC}$", "$\\overrightarrow{CA}$", "$\\overrightarrow{BA}$", "$\\overrightarrow{CB}$"], correctIndex: 3, explain: "AB - AC = CB." },
        { prompt: "Cho tứ diện $ABCD$ có trọng tâm $G$. Đẳng thức vectơ nào sau đây đúng?", math: "G", options: ["$\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}+\\overrightarrow{GD}=\\vec{0}$", "$\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC}=\\overrightarrow{GD}$", "$\\overrightarrow{GA}+\\overrightarrow{GB}=\\overrightarrow{GC}+\\overrightarrow{GD}$", "$\\overrightarrow{AG}+\\overrightarrow{BG}+\\overrightarrow{CG}=\\overrightarrow{DG}$"], correctIndex: 0, explain: "GA + GB + GC + GD = 0." },
        { prompt: "Trong không gian $Oxyz$, vectơ $\\vec{u} = 3\\vec{i} - 2\\vec{k}$ có tọa độ là:", math: "\\vec{u} = 3\\vec{i} - 2\\vec{k}", options: ["$(3; -2; 0)$", "$(3; 0; -2)$", "$(0; 3; -2)$", "$(3; 1; -2)$"], correctIndex: 1, explain: "u = (3; 0; -2)." },
        { prompt: "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $P(-4; 2; 7)$ lên trục $Oz$ có tọa độ là:", math: "P(-4;2;7) \\to Oz", options: ["$(-4; 2; 0)$", "$(-4; 0; 0)$", "$(0; 0; 7)$", "$(0; 2; 7)$"], correctIndex: 2, explain: "Hình chiếu lên Oz là (0; 0; 7)." },
        { prompt: "Trong không gian $Oxyz$, độ dài của vectơ $\\vec{a} = (2; -3; 6)$ bằng:", math: "|\\vec{a}|", options: ["$7$", "$11$", "$5$", "$49$"], correctIndex: 0, explain: "|a| = √(4 + 9 + 36) = 7." },
        { prompt: "Trong không gian $Oxyz$, cho $\\vec{u} = (1; -2; 3)$. Vectơ nào sau đây cùng phương với $\\vec{u}$?", math: "\\vec{u} = (1; -2; 3)", options: ["$(2; -4; -6)$", "$(1; 2; 3)$", "$(-1; -2; -3)$", "$(-2; 4; -6)$"], correctIndex: 3, explain: "(-2; 4; -6) = -2u nên cùng phương." },
        { prompt: "Thành tích chạy $100\\text{ m}$ (giây) của $35$ học sinh lớp 12E cho ở bảng sau. Khoảng biến thiên của mẫu số liệu bằng:", visual: freqTable("Thời gian (giây)", "Số học sinh", ["[11; 12)", "[12; 13)", "[13; 14)", "[14; 15)"], [5, 14, 10, 6]), math: "R = 15 - 11", options: ["$5$", "$3$", "$4$", "$14$"], correctIndex: 2, explain: "Khoảng biến thiên R = 15 - 11 = 4 (giây)." },
        { prompt: "Một mẫu số liệu ghép nhóm có phương sai bằng $12,25$. Độ lệch chuẩn của mẫu số liệu đó bằng:", math: "s^2 = 12,25", options: ["$6,125$", "$3,5$", "$4,5$", "$2,5$"], correctIndex: 1, explain: "s = √12,25 = 3,5." }
      ],
      tf: {
        prompt: "Cho hàm số phân thức:",
        math: "y = \\dfrac{x^2 - 3x + 3}{x - 2}",
        statements: [
          { text: "Đường tiệm cận đứng của đồ thị (C) là x = 2.", isTrue: true },
          { text: "Đường tiệm cận xiên của đồ thị (C) là y = x + 1.", isTrue: false },
          { text: "Hàm số đạt cực tiểu tại x = 3 với giá trị cực tiểu bằng 3.", isTrue: true },
          { text: "Tâm đối xứng của đồ thị (C) là I(2; -1).", isTrue: false }
        ],
        hint: "TCX y = x - 1 và tâm đối xứng I(2; 1)."
      },
      short: {
        prompt: "Giá trị lớn nhất của hàm số y = x + √(8 - x²) trên [-2√2; 2√2] bằng bao nhiêu?",
        math: "y = x + \\sqrt{8 - x^2}",
        answer: "4",
        hint: "y(2) = 4 là giá trị lớn nhất."
      }
    }
  ];
})();

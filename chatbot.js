/* ===== CHATBOT TƯ VẤN (trả lời theo kịch bản) ===== */
(function () {
  var TEL = "0983221981", TELS = "0983.221.981";
  var CS = [
    { n: "Cơ sở 1", a: "208 Trần Hưng Đạo, TT. Ninh Giang, Ninh Giang, Hải Dương", m: "" },
    { n: "Cơ sở 2", a: "79 Trần Hưng Đạo, P. Ngọc Châu, Hải Dương", m: "" },
    { n: "Cơ sở 3", a: "419 Nguyễn Văn Linh, P. Phạm Ngũ Lão, Hải Dương", m: "" },
    { n: "Cơ sở 4", a: "122 Trần Hưng Đạo, P. Trần Phú, TP Hải Dương", m: "" }
  ];
  /* m = link bản đồ riêng của từng cơ sở (để trống thì tự tìm theo địa chỉ trên Bing Maps) */
  function mapUrl(c) { return c.m || "https://www.bing.com/maps?q=" + encodeURIComponent(c.a); }
  var CSHTML = CS.map(function (c) {
    return '<div class="cb-cs"><b>' + c.n + ":</b> " + c.a + '<br><a class="cb-act" href="' + mapUrl(c) + '" target="_blank" rel="noopener">📍 Xem bản đồ</a></div>';
  }).join("");
  var A = {
    call: '<a class="cb-act r" href="tel:' + TEL + '">📞 Gọi ' + TELS + "</a>",
    zalo: '<a class="cb-act b" href="https://zalo.me/' + TEL + '">💬 Nhắn Zalo</a>',
    price: '<a class="cb-act" href="#bang-gia">📋 Xem bảng giá</a>',
    map: function () {
      return '<a class="cb-act" href="' + (typeof MAP !== "undefined" ? MAP : "#") + '" target="_blank" rel="noopener">📍 Xem bản đồ</a>';
    }
  };
  /* ====== NỘI DUNG TRẢ LỜI: sửa tại đây ======
     k = danh sách từ khoá KHÔNG DẤU, a = câu trả lời (có thể dùng HTML) */
  var KB = [
    { k: ["xin chao", "chao", "hello", "hi", "alo"], a: "Chào bạn! Mình là trợ lý của Bánh Gai Bà Tới. Bạn cần hỏi về giá, địa chỉ, giao hàng hay cách đặt bánh ạ?" },
    { k: ["bang gia", "gia", "gia ca", "bao nhieu", "tien"], a: "Bảng giá hiện tại (10 chiếc):<br>• Bánh Gai thường: 60.000đ<br>• Bánh Gai Đặc biệt: 80.000đ<br>• Bánh Gai Cốm Dừa: 100.000đ<br>• Bánh Gấc đặc biệt: 80.000đ", x: ["price", "call"] },
    { k: ["dia chi", "co so", "o dau", "cua hang", "chi nhanh", "mua o dau"], a: "Bên mình có 4 cơ sở, bạn bấm nút bên dưới mỗi địa chỉ để xem bản đồ:" + CSHTML, x: ["call"] },
    { k: ["ship", "giao hang", "van chuyen", "gui hang", "freeship"], a: "Bánh có ship các tỉnh toàn quốc ạ. Phí ship và thời gian giao tuỳ địa chỉ nhận, bạn nhắn Zalo hoặc gọi để được báo cụ thể nhé.", x: ["zalo", "call"] },
    { k: ["dat banh", "dat hang", "dat", "mua", "order"], a: "Để đặt bánh, bạn gọi hoặc nhắn Zalo và cho mình biết: loại bánh, số lượng, địa chỉ nhận hàng nhé.", x: ["call", "zalo"] },
    { k: ["loai", "cac loai", "banh gi", "san pham", "menu", "co nhung"], a: "Bên mình có 4 loại bánh:<br>• Bánh Gai thường<br>• Bánh Gai Đặc biệt (có hạt sen, to hơn bánh thường)<br>• Bánh Gai Cốm Dừa<br>• Bánh Gấc đặc biệt", x: ["price"] },
    { k: ["thanh phan", "nguyen lieu", "lam tu"], a: "Bánh Gai Đặc biệt gồm: bột nếp, lá gai, đỗ xanh, dừa tươi, mứt bí, hạt sen, mỡ, giảm ngọt. Bánh làm mới, không chất bảo quản." },
    { k: ["dac biet"], a: "Bánh Gai Đặc biệt thơm ngon, mềm dẻo, ít ngọt, hấp mới mỗi ngày. Có thêm hạt sen và to hơn bánh gai thường. Giá 80.000đ/10 chiếc." },
    { k: ["thuong", "truyen thong"], a: "Bánh Gai thường nhân đỗ, dừa, mứt bí truyền thống, mềm, ngọt nhẹ, dẻo, dễ ăn vừa miệng. Giá 60.000đ/10 chiếc." },
    { k: ["com dua", "com"], a: "Bánh Gai Cốm Dừa là vị mới đang được yêu thích. Giá 100.000đ/10 chiếc." },
    { k: ["gac"], a: "Bánh Gấc thơm ngon, mềm dẻo, ít ngọt. Giá 80.000đ/10 chiếc." },
    { k: ["bao quan", "han dung", "de duoc", "de bao lau", "han su dung"], a: "Bánh làm mới, không chất bảo quản và chỉ hấp 1 lần nên bạn nên dùng sớm. Thời hạn và cách bảo quản chính xác bạn gọi để được tư vấn nhé.", x: ["call"] },
    { k: ["gio", "mo cua", "dong cua", "may gio"], a: "Giờ mở cửa mỗi cơ sở có thể khác nhau, bạn gọi hoặc nhắn Zalo để được báo chính xác nhé.", x: ["call", "zalo"] },
    { k: ["so luong lon", "qua bieu", "lam qua", "mua si", "dat nhieu", "tet"], a: "Nếu bạn cần mua số lượng lớn hoặc làm quà biếu, bạn liên hệ trực tiếp để được tư vấn và báo giá nhé.", x: ["call", "zalo"] },
    { k: ["lien he", "sdt", "so dien thoai", "zalo", "hotline", "goi"], a: "Bạn liên hệ Bánh Gai Bà Tới theo số " + TELS + " nhé.", x: ["call", "zalo"] },
    { k: ["cam on", "thank", "thanks"], a: "Cảm ơn bạn đã quan tâm Bánh Gai Bà Tới ạ! Cần thêm gì bạn cứ hỏi nhé." }
  ];
  var FALLBACK = "Mình chưa hiểu rõ câu này. Bạn gọi hoặc nhắn Zalo để được nhân viên tư vấn trực tiếp nhé.";
  var CHIPS = ["Bảng giá", "Địa chỉ các cơ sở", "Giao hàng toàn quốc", "Cách đặt bánh", "Các loại bánh"];

  function norm(s) {
    return " " + s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, " ").trim() + " ";
  }
  function answer(text) {
    var n = norm(text), best = null, top = 0;
    KB.forEach(function (e) {
      var sc = 0;
      e.k.forEach(function (w) { if (n.indexOf(" " + w + " ") > -1) sc += w.split(" ").length; });
      if (sc > top) { top = sc; best = e; }
    });
    if (!best) return { a: FALLBACK, x: ["call", "zalo"] };
    return best;
  }
  /*DOM*/
  var AV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="4"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9" cy="13.5" r="1.2" fill="currentColor" stroke="none"/><circle cx="15" cy="13.5" r="1.2" fill="currentColor" stroke="none"/><path d="M10 16.8h4"/></svg>';
  var root = document.createElement("div");
  root.id = "cb";
  root.innerHTML =
    '<div id="cb-box"><div id="cb-h"><span class="cb-av big">' + AV + '</span><div class="cb-t"><b>Tư vấn khách hàng</b><small>Trả lời tự động</small></div><button id="cb-x" type="button" aria-label="Đóng">✕</button></div>' +
    '<div id="cb-log"></div><div id="cb-chips"></div>' +
    '<form id="cb-f"><input id="cb-in" placeholder="Nhập câu hỏi…" autocomplete="off"><button type="submit">Gửi</button></form></div>';
  document.body.appendChild(root);
  /* nút chat nổi ở góc phải dưới (thay cho cột nút Gọi/Zalo cũ) */
  var fl = document.querySelector(".fl");
  if (!fl) { fl = document.createElement("div"); fl.className = "fl"; document.body.appendChild(fl); }
  fl.innerHTML = '<button id="cb-btn" type="button" aria-label="Nhắn tin tư vấn" title="Tư vấn"><span class="cb-ic">💬</span><span class="cb-tx">Nhắn tin</span></button>';
  var box = document.getElementById("cb-box"), log = document.getElementById("cb-log"), inp = document.getElementById("cb-in"), started = false;

  function add(html, who, isText) {
    var d = document.createElement("div");
    d.className = "cb-m " + who;
    if (isText) d.textContent = html; else d.innerHTML = html;
    if (who === "bot") {
      var row = document.createElement("div");
      row.className = "cb-r";
      row.innerHTML = '<span class="cb-av">' + AV + "</span>";
      row.appendChild(d);
      log.appendChild(row);
    } else log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  function botSay(r) {
    var t = add("…", "bot");
    setTimeout(function () {
      var acts = (r.x || []).map(function (k) { return typeof A[k] === "function" ? A[k]() : A[k]; }).join("");
      t.innerHTML = r.a + (acts ? "<div>" + acts + "</div>" : "");
      log.scrollTop = log.scrollHeight;
    }, 450);
  }
  function ask(text) {
    text = text.trim();
    if (!text) return;
    add(text, "me", true);
    botSay(answer(text));
  }
  document.getElementById("cb-chips").innerHTML = CHIPS.map(function (c) { return '<button type="button">' + c + "</button>"; }).join("");
  document.getElementById("cb-chips").onclick = function (e) { if (e.target.tagName === "BUTTON") ask(e.target.textContent); };
  document.getElementById("cb-f").onsubmit = function (e) { e.preventDefault(); ask(inp.value); inp.value = ""; };
  document.getElementById("cb-btn").onclick = function () {
    box.classList.toggle("o");
    if (box.classList.contains("o")) {
      if (!started) { started = true; botSay(answer("xin chao")); }
      inp.focus();
    }
  };
  document.getElementById("cb-x").onclick = function () { box.classList.remove("o"); };
})();
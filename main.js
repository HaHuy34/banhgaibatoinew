var MAP =
  "https://www.bing.com/maps/search?v=2&pc=FACEBK&mid=8100&mkt=en-US&FORM=FBKPL1&style=r&q=b%C3%A1nh+gai+b%C3%A0+t%E1%BB%9Bi&secq=B%C3%A1nh+gai+B%C3%80+T%E1%BB%9AI+chuy%E1%BB%83n+sang+nh%C3%A0+s%E1%BB%91+3A+L%C3%9D+TH%C6%AF%E1%BB%9CNG+KI%E1%BB%86T+banh+gai+ba+t%E1%BB%9Bi&sece=ypid%3AYNE2738757F28EDCAA&cp=20.936579%7E106.329491&lvl=16";
document.getElementById("mp1").href = MAP;
/* img: dán link ảnh thật vào đây (ảnh Blogger của bạn). Để trống sẽ hiện nền màu thay thế. */
var P = [
  {
    id: "banh-gai-thuong",
    l: "banhgai",
    t: "Bánh Gai truyền thống loại bé",
    d: "Bánh gai thường nhân đỗ, dừa mứt bí truyền thống, bánh mềm ngọt nhẹ, dẻo, dễ ăn vừa miệng",
    e: "🌿",
    c: "#2e5a2a,#7aa86a",
    img: "./image/banhgaitruyenthong.jpg",
  },
  {
    id: "bang-gia",
    l: "hot",
    t: "Bảng giá Bánh Gai bánh Gấc Bà Tới",
    d: "Bảng giá bánh Gai, Bánh Gấc Bà Tới mới nhất: Đảm bảo bánh mới, không chất bảo quản, không hấp…",
    e: "💰",
    c: "#f6e58d,#e0b83a",
    img: "./image/price.webp",
  },
  {
    id: "banh-gac-dac-biet",
    l: "banhgac",
    t: "Bánh Gấc đặc biệt Bà Tới",
    d: "Bánh Gấc Bà Tới: thơm ngon mềm dẻo ít ngọt",
    e: "🟠",
    c: "#d9480f,#ffa94d",
    img: "./image/ok.jpg",
  },
  {
    id: "banh-gai-dac-biet",
    l: "banhgai",
    t: "Bánh Gai Đặc Biệt Ninh Giang",
    f: "Bánh Gai Đặc Biệt: thơm ngon mềm dẻo, ít ngọt, hấp mới mỗi ngày.",
    i: "Thành phần: bột nếp, lá gai, đỗ xanh, dừa tươi, mứt bí, hạt sen, mỡ. Giảm ngọt",
    d: "Bánh Gai Đặc Biệt: thơm ngon mềm dẻo, ít ngọt, hấp mới mỗi ngày. Thành phần: bột nếp, lá gai, …",
    e: "🌿",
    c: "#3b3b2a,#9a8a5a",
    img: "./image/banhgaicomdua.jpg",
  },
  {
    id: "banh-gai-com-dua",
    l: "banhgai",
    t: "Bánh Gai Cốm Dừa",
    d: "Bánh Gai vị Cốm dừa là một vị bánh gai mới đang được yêu thích. Thành phần: Bột nếp, lá gai, cố…",
    e: "🥥",
    c: "#4c8a2b,#b5d98a",
    img: "./image/banhgai.jpg",
  },
  {
    id: "gin-giu-net-dep",
    l: "",
    t: "Bánh gai Bà Tới gìn giữ nét đẹp truyền thống Ninh Giang Hải Dương",
    d: "Bánh gai bánh gấc nhãn hiệu Bà Tới gìn giữ nét tinh hoa từ Bánh Gai gia truyền Bà Tới tại Ni…",
    e: "📜",
    c: "#263238,#78909c",
    imgs: ["/image/img3.jpg", "/image/img2.jpg", "/image/img1.jpg"],
  },
  {
    id: "banh-nuong-chiet-giang",
    l: "",
    t: "Bánh nướng Chiết Giang và Bánh gai Bà Tới bánh nào ngon hơn",
    d: "Bánh nướng chiết Giang là đặc sản nổi tiếng của Trung Quốc. Vỏ bánh mỏng, giòn thơm làm từ bột …",
    e: "🥮",
    c: "#6d4c2f,#d8a868",
    img: "",
  },
];

P.forEach(function (p) {
  if (p.imgs && p.imgs.length && !p.img) p.img = p.imgs[0];
});
function imgsHtml(p) {
  var L = p.imgs && p.imgs.length ? p.imgs : [p.img || ""];
  return L.map(function (u) {
    return (
      '<div class="th dimg" style="' +
      bg({ c: p.c, img: u }) +
      '">' +
      (u ? "" : p.e) +
      "</div>"
    );
  }).join("");
}
function g(id) {
  return P.filter(function (p) {
    return p.id === id;
  })[0];
}
function href(p) {
  return p.id === "bang-gia" ? "#bang-gia" : "#bai-" + p.id;
}
function bg(p) {
  var s = "linear-gradient(135deg," + p.c + ")";
  return "background-image:" + (p.img ? "url(" + p.img + ")," : "") + s;
}
function lb(p) {
  return p.l ? '<span class="lb">' + p.l + "</span>" : "";
}
function it(p) {
  return (
    '<a class="it" href="' +
    href(p) +
    '" style="' +
    bg(p) +
    '"><div class="c">' +
    lb(p) +
    "<h3>" +
    p.t +
    "</h3></div></a>"
  );
}
function big(p) {
  return (
    '<a class="big" href="' +
    href(p) +
    '" style="display:block"><div class="th" style="' +
    bg(p) +
    '">' +
    (p.img ? "" : p.e) +
    lb(p) +
    "</div><h2>" +
    p.t +
    "</h2><p>" +
    p.d +
    "</p></a>"
  );
}
function sm(p) {
  return (
    '<a class="sm" href="' +
    href(p) +
    '"><div class="th" style="' +
    bg(p) +
    '">' +
    (p.img ? "" : p.e) +
    "</div><span>" +
    p.t +
    "</span></a>"
  );
}
function row(p) {
  return (
    '<a class="row" href="' +
    href(p) +
    '"><div class="th" style="' +
    bg(p) +
    '">' +
    (p.img ? "" : p.e) +
    lb(p) +
    "</div><div><h2>" +
    p.t +
    "</h2><p>" +
    p.d +
    "</p></div></a>"
  );
}
function sh(t, l) {
  return (
    '<div class="sh"><h4>' +
    t +
    "</h4>" +
    (l ? '<a href="' + l + '">Xem tất cả</a>' : "") +
    "</div>"
  );
}
function by(l) {
  return P.filter(function (p) {
    return p.l === l;
  });
}
var HERO =
  '<div class="card hero-card"><div class="hero">' +
  it(g("bang-gia")) +
  '<div class="hr">' +
  it(g("banh-gac-dac-biet")) +
  it(g("banh-gai-dac-biet")) +
  it(g("banh-gai-com-dua")) +
  "</div></div></div>";
function gmap() {
  return (
    '<a class="gmap" href="' +
    MAP +
    '" target="_blank" rel="noopener"><div class="gi"><b>Bánh Gai Bà Tới 208 Trần Hưng Đạo</b><span>208 Trần Hưng Đạo, TT. Ninh Giang, Ninh Giang, Hải Dương, Việt Nam</span><span>5.0 ★ (10)</span><u>Mở trong Maps</u></div><i>📍</i></a>'
  );
}
var RD = [
  "banh-gai-thuong",
  "bang-gia",
  "banh-gac-dac-biet",
  "banh-gai-dac-biet",
  "banh-gai-com-dua",
  "gin-giu-net-dep",
  "banh-nuong-chiet-giang",
];
function lrow(p) {
  return row(p).replace('class="row"', 'class="row lrow"');
}
function lab(l) {
  return (
    '<div class="lh">' +
    l +
    " ›</div>" +
    by(l).slice(0, 3).map(lrow).join("") +
    '<div id="more"></div><button class="lm" id="lm" data-l="' +
    l +
    '">Tải thêm bài đăng </button>'
  );
}
var V = {
  home: function (f) {
    var bgai = by("banhgai");
    return (
      '<div class="card">' +
      sh("Sản phẩm bánh gai", "#banhgai") +
      '<div class="two">' +
      big(bgai[0]) +
      "<div>" +
      sm(bgai[1]) +
      sm(bgai[2]) +
      "</div></div></div>" +
      '<div class="card">' +
      sh("Bánh gấc", "#banhgac") +
      '<div class="half">' +
      big(by("banhgac")[0]) +
      "</div></div>" +
      sh("Đọc thêm", "#home") +
      RD.slice(0, 3)
        .map(function (i) {
          return row(g(i));
        })
        .join("") +
      '<div id="more"></div><button class="lm" id="lm" data-l="">Tải thêm bài đăng</button>'
    );
  },
  banhgai: function () {
    return lab("banhgai");
  },
  banhgac: function () {
    return lab("banhgac");
  },
  "bang-gia": function () {
    return (
      '<article class="page"><h1>Bảng giá Bánh Gai bánh Gấc Bà Tới</h1><p>Bảng giá bánh Gai, Bánh Gấc Bà Tới mới nhất:<br>Đảm bảo bánh mới, không chất bảo quản, không hấp lại chỉ hấp 1 lần duy nhất từ bánh sống.</p><img class="pimg" src="' +
      g("bang-gia").img +
      '" alt="Bảng giá Bánh Gai bánh Gấc Bà Tới">' +
      '<ul class="pl"><li>Bánh Gai thường: 60.000/10 chiếc</li><li>Bánh Gai Đặc biệt: 80.000/10 chiếc</li><li>Bánh Gai Cốm Dừa: 100.000/10 chiếc</li><li>Bánh Gấc đặc biệt: 80.000/10 chiếc</li></ul>' +
      "</article>"
    );
  },

  "lien-he": function () {
    return (
      '<article class="page">' +
      '<h1 style="font-size:26px;margin-top:0">Liên hệ bánh gai Bà Tới</h1>' +
      '<div style="font-size:17px;line-height:1.9;margin:16px 0">' +
      '<p><strong style="font-size:19px">Cơ sở 1:</strong> 208 Trần Hưng Đạo, TT. Ninh Giang, Ninh Giang, Hải Dương, Vietnam</p>' +
      '<p><strong style="font-size:19px">Cơ sở 2:</strong> 79 Trần Hưng Đạo, P. Ngọc Châu, Hà Nội, Hải Dương, Việt Nam</p>' +
      '<p><strong style="font-size:19px">Cơ sở 3:</strong> 419 Nguyễn Văn Linh, P. Phạm Ngũ Lão, Hải Dương</p>' +
      '<p><strong style="font-size:19px">Cơ sở 4:</strong> 122 Trần Hưng Đạo, P. Trần Phú, Thành phố Hải Dương, Hải Dương</p>' +
      "</div>" +
      '<p style="font-size:18px;margin:16px 0"><strong>ĐT:</strong> 0983.221.981</p>' +
      gmap() +
      "</article>"
    );
  },

  post: function (id) {
    var p = g(id);
    if (!p) return V.home();
    return (
      '<article class="page"><div class="crumb"><a href="#home">Trang chủ</a>' +
      (p.l ? ' › <a href="#' + p.l + '">' + p.l + "</a>" : "") +
      '</div><h1 class="dh">' +
      p.t +
      "</h1><p>" +
      (p.f || p.d) +
      "</p>" +
      (p.i ? "<p>" + p.i + "</p>" : "") +
      imgsHtml(p) +
      "</article>"
    );
  },
};
function route() {
  var h = (location.hash || "#home").slice(1),
    el = document.getElementById("ct");
  el.innerHTML =
    h.indexOf("bai-") === 0 ? V.post(h.slice(4)) : (V[h] || V.home)();
  document.getElementById("hero").innerHTML =
    h === "home" || !location.hash ? HERO : '<div style="height:16px"></div>';
  document.querySelectorAll("#nv a").forEach(function (a) {
    a.classList.toggle("on", a.dataset.r === h);
  });
  document.getElementById("nv").classList.remove("o");
  window.scrollTo(0, 0);
  var m = document.getElementById("lm");
  if (m)
    m.onclick = function () {
      var r = m.dataset.l
        ? by(m.dataset.l).slice(3).map(lrow)
        : RD.slice(3).map(function (i) {
            return row(g(i));
          });
      document.getElementById("more").innerHTML = r.join("");
      m.outerHTML = '<span class="none">Không tìm thấy kết quả nào</span>';
    };
  var f = document.getElementById("cf");
  if (f)
    f.onsubmit = function (e) {
      e.preventDefault();
      document.getElementById("ok").textContent =
        "Cảm ơn bạn! Vui lòng gọi 0983.221.981 để xác nhận đơn.";
      f.reset();
    };
}
document.getElementById("rc").innerHTML =
  it(g("bang-gia")) +
  ["gin-giu-net-dep", "banh-gac-dac-biet", "banh-gai-com-dua"]
    .map(function (i) {
      return sm(g(i));
    })
    .join("");
document.getElementById("mb").onclick = function () {
  document.getElementById("nv").classList.toggle("o");
};
window.addEventListener("hashchange", route);
route();
var cbScript = document.createElement("script");
cbScript.src = "chatbot.js";
document.body.appendChild(cbScript);

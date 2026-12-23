// Định dạng tiền: 35000 -> 35.000 đ
function dinhDang(n) { return Number(n).toLocaleString('vi-VN') + ' đ'; }

// Thông báo nhỏ ở cuối màn hình
function showToast(msg) {
    let t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 1800);
}

// Hiển thị sản phẩm gợi ý (8 sản phẩm đầu)
let hienThiDs = ds.slice(0, 8);
for (let i = 0; i < hienThiDs.length; i++) {
    document.getElementById('productAll').innerHTML +=
        `<div class="col3">
            <img src="image/${hienThiDs[i].hinh}" alt="${hienThiDs[i].ten}" onclick="detail(${hienThiDs[i].id})" style="cursor:pointer">
            <h2>${hienThiDs[i].ten}</h2>
            <span class="tag">${hienThiDs[i].loai}</span>
            <p>${hienThiDs[i].mota}</p>
            <h3>${hienGia(hienThiDs[i])}</h3>
            <button class="fm1" onclick="addCart(${i},${hienThiDs[i].id})">Thêm vào giỏ</button>
        </div>`;
}

// Khởi tạo giỏ hàng từ localStorage
let giohang = JSON.parse(localStorage.getItem('giohang_Storage')) || [];
viewCart();

function luuGio() {
    localStorage.setItem('giohang_Storage', JSON.stringify(giohang));
    viewCart();
}

function addCart(index, ID) {
    let found = false;
    for (let i = 0; i < giohang.length; i++) {
        if (giohang[i].id == ID) { giohang[i].sl++; found = true; break; }
    }
    if (!found) {
        let sp = { ...ds[index] };
        sp.sl = 1;
        giohang.push(sp);
    }
    showToast('Đã thêm "' + ds[index].ten + '" vào giỏ hàng');
    luuGio();
}

function viewCart() {
    let kq = "";
    let tongtien = 0;

    if (giohang.length === 0) {
        kq = `<tr><td colspan="7" class="cart-empty">Giỏ hàng đang trống. <a href="#productAll">Chọn vài món ngon bên dưới nhé</a>.</td></tr>`;
    }

    for (let i = 0; i < giohang.length; i++) {
        let thanhtien = giaBan(giohang[i]) * giohang[i].sl;
        tongtien += thanhtien;
        kq += `
        <tr>
            <td data-label="STT">${i + 1}</td>
            <td data-label="Sản phẩm">${giohang[i].ten}</td>
            <td data-label="Hình"><img src="image/${giohang[i].hinh}" alt="${giohang[i].ten}"></td>
            <td data-label="Số lượng">
                <div class="qty">
                    <button type="button" onclick="giamSL(${i})" aria-label="Giảm">−</button>
                    <span>${giohang[i].sl}</span>
                    <button type="button" onclick="tangSL(${i})" aria-label="Tăng">+</button>
                </div>
            </td>
            <td data-label="Đơn giá">${dinhDang(giaBan(giohang[i]))}</td>
            <td data-label="Thành tiền">${dinhDang(thanhtien)}</td>
            <td data-label="Thao tác"><button type="button" class="btn-xoa" onclick="xoaSanPham(${i})">Xoá</button></td>
        </tr>`;
    }

    document.getElementById("addCart").innerHTML = kq;
    document.getElementById("tongtien").innerText = dinhDang(tongtien);
    if (window.capNhatBadgeGio) capNhatBadgeGio();
    let ck = document.getElementById("ck-tong");
    if (ck) ck.innerText = dinhDang(tongtien);
    if (giohang.length === 0) { let f = document.getElementById("checkout"); if (f) f.style.display = "none"; }
}

function detail(id) { window.location.href = `detail.html?id=${id}`; }

function tangSL(index) { giohang[index].sl++; luuGio(); }

function giamSL(index) {
    if (giohang[index].sl > 1) { giohang[index].sl--; luuGio(); }
}

function xoaSanPham(index) {
    giohang.splice(index, 1);
    luuGio();
}

// ===== THANH TOÁN + THÔNG TIN KHÁCH HÀNG =====
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function tinhTong() { return giohang.reduce((t, sp) => t + giaBan(sp) * sp.sl, 0); }

// Bước 1: bấm "Thanh toán" -> mở form thông tin khách hàng (điền sẵn nếu đã đăng nhập)
function thanhToan() {
    if (giohang.length === 0) {
        showToast("Giỏ hàng đang trống, hãy chọn vài món ngon nhé!");
        return;
    }
    let sdtDN = localStorage.getItem("nguoidung_sdt");
    let tk = (JSON.parse(localStorage.getItem("taikhoan_Storage")) || []).find(a => a.sdt === sdtDN);
    if (tk) {
        let dat = (id, v) => { let o = document.getElementById(id); if (o && !o.value) o.value = v || ""; };
        dat("ck-hoten", tk.hoten); dat("ck-sdt", tk.sdt); dat("ck-email", tk.email); dat("ck-diachi", tk.diachi);
    }
    document.getElementById("ck-tong").innerText = dinhDang(tinhTong());
    document.getElementById("ck-msg").innerText = "";
    let f = document.getElementById("checkout");
    f.style.display = "block";
    f.scrollIntoView({ behavior: "smooth" });
}

function dongThanhToan() {
    document.getElementById("checkout").style.display = "none";
    window.scrollTo({ top: document.querySelector(".cart-section").offsetTop - 20, behavior: "smooth" });
}

function loiForm(msg, id) {
    document.querySelectorAll("#checkout .sai").forEach(o => o.classList.remove("sai"));
    document.getElementById("ck-msg").innerText = msg;
    let o = document.getElementById(id);
    if (o) { o.classList.add("sai"); o.focus(); }
}

// Bước 2: kiểm tra thông tin -> lưu đơn -> hiện hoá đơn có thông tin khách hàng
function xacNhanDatHang() {
    if (giohang.length === 0) { loiForm("Giỏ hàng đang trống.", ""); return; }

    let hoten = document.getElementById("ck-hoten").value.trim().replace(/\s+/g, " ");
    let sdt = document.getElementById("ck-sdt").value.trim();
    let email = document.getElementById("ck-email").value.trim();
    let diachi = document.getElementById("ck-diachi").value.trim().replace(/\s+/g, " ");
    let ghichu = document.getElementById("ck-ghichu").value.trim();
    let pttt = document.querySelector('input[name="pttt"]:checked').value;

    if (hoten.length < 2) { loiForm("Bạn vui lòng nhập họ tên nhé!", "ck-hoten"); return; }
    if (!/^0\d{9}$/.test(sdt)) { loiForm("Số điện thoại gồm 10 chữ số và bắt đầu bằng số 0.", "ck-sdt"); return; }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { loiForm("Email chưa đúng định dạng.", "ck-email"); return; }
    if (diachi.length < 10) { loiForm("Bạn ghi rõ địa chỉ giao hàng (số nhà, đường, quận/huyện) giúp mình nhé.", "ck-diachi"); return; }

    let don = {
        ma: "SS" + Date.now().toString().slice(-8),
        ngay: new Date().toLocaleString("vi-VN"),
        khach: { hoten: hoten, sdt: sdt, email: email, diachi: diachi, ghichu: ghichu },
        pttt: pttt,
        items: giohang.map(sp => ({ ten: sp.ten, sl: sp.sl, gia: giaBan(sp) })),
        tong: tinhTong()
    };

    let dsDon = JSON.parse(localStorage.getItem("donhang_Storage")) || [];
    dsDon.push(don);
    localStorage.setItem("donhang_Storage", JSON.stringify(dsDon));

    hienHoaDon(don);

    giohang = [];
    localStorage.removeItem("giohang_Storage");
    document.getElementById("checkout").style.display = "none";
    ["ck-ghichu"].forEach(id => document.getElementById(id).value = "");
    viewCart();
}

function hienHoaDon(d) {
    let dong = d.items.map(it => `<tr><td>${esc(it.ten)} × ${it.sl}</td><td>${dinhDang(it.gia * it.sl)}</td></tr>`).join("");
    let k = d.khach;
    document.getElementById("modalDon").innerHTML = `
        <div class="don-box">
            <div class="tick">✓</div>
            <h2>Đặt hàng thành công!</h2>
            <p class="ma">Mã đơn <b>${d.ma}</b> · ${esc(d.ngay)}</p>
            <h4>Thông tin khách hàng</h4>
            <div class="don-info">
                <p><span>Họ tên:</span><b>${esc(k.hoten)}</b></p>
                <p><span>Số điện thoại:</span>${esc(k.sdt)}</p>
                ${k.email ? `<p><span>Email:</span>${esc(k.email)}</p>` : ""}
                <p><span>Địa chỉ giao:</span>${esc(k.diachi)}</p>
                ${k.ghichu ? `<p><span>Ghi chú:</span>${esc(k.ghichu)}</p>` : ""}
                <p><span>Thanh toán:</span>${esc(d.pttt)}</p>
            </div>
            <h4>Món đã đặt</h4>
            <table class="don-tbl">${dong}</table>
            <div class="don-tong"><span>Tổng cộng</span><b>${dinhDang(d.tong)}</b></div>
            <p style="color:#666;font-size:14px;margin-top:14px">Cảm ơn bạn! Sushi Snow sẽ liên hệ qua số điện thoại để xác nhận và giao món sớm nhất.</p>
            <div class="don-actions">
                <button type="button" onclick="window.print()">In hoá đơn</button>
                <a class="chinh" href="index.html">Về trang chủ</a>
            </div>
        </div>`;
    document.getElementById("modalDon").classList.add("show");
}

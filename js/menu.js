// ===== Nút mở/đóng menu trên điện thoại =====
document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('.menu-toggle');
    var menu = document.querySelector('.menu');
    if (btn && menu) btn.addEventListener('click', function () { menu.classList.toggle('open'); });
});

// ===== Số lượng hiện trên icon giỏ hàng (gọi lại được từ các trang khác) =====
function capNhatBadgeGio() {
    var el = document.getElementById('soGio');
    if (!el) return;
    var gio = [];
    try { gio = JSON.parse(localStorage.getItem('giohang_Storage')) || []; } catch (e) {}
    var tong = gio.reduce(function (t, s) { return t + (s.sl || 1); }, 0);
    el.textContent = tong;
    el.style.display = tong > 0 ? 'inline-block' : 'none';
}
document.addEventListener('DOMContentLoaded', capNhatBadgeGio);

// ===== Đã đăng nhập: icon tài khoản hiện tên + nút Đăng xuất =====
document.addEventListener('DOMContentLoaded', function () {
    var ten = localStorage.getItem('nguoidung_Storage');
    var dd = document.querySelectorAll('.menu li.dropdown');
    if (!ten || !dd.length) return;
    var acc = dd[dd.length - 1];
    var a = acc.querySelector('a');
    a.innerHTML = '<i class="fa-solid fa-circle-user"></i> <span class="ten-nguoi"></span> ▾';
    a.querySelector('.ten-nguoi').textContent = ten;
    a.title = 'Xin chào, ' + ten;
    acc.querySelector('.menu-con').innerHTML = '<li><a href="#" id="btnDangXuat"><i class="fa-solid fa-right-from-bracket"></i> Đăng xuất</a></li>';
    document.getElementById('btnDangXuat').addEventListener('click', function (e) {
        e.preventDefault();
        localStorage.removeItem('nguoidung_Storage');
        localStorage.removeItem('nguoidung_sdt');
        window.location.href = 'index.html';
    });
});

// ===== HỘP THOẠI ĐĂNG NHẬP / ĐĂNG KÝ (popup dùng chung cho mọi trang) =====
(function () {
    var HTML =
    '<div class="am-box" role="dialog" aria-modal="true" aria-labelledby="amTitle">' +
      '<button type="button" class="am-close" id="amClose" aria-label="Đóng"><i class="fa-solid fa-xmark"></i></button>' +
      '<h2 class="am-title" id="amTitle">XIN CHÀO</h2>' +
      '<p class="am-sub">Chào mừng bạn đến với Sushi Snow</p>' +
      '<div class="am-tabs">' +
        '<button type="button" class="am-tab active" id="amTabDN">Đăng nhập</button>' +
        '<button type="button" class="am-tab" id="amTabDK">Đăng ký</button>' +
      '</div>' +

      '<div id="amPanelDN">' +
        '<label for="am-dn-sdt">Tài khoản</label>' +
        '<input type="tel" id="am-dn-sdt" placeholder="Nhập số điện thoại" maxlength="10" inputmode="numeric" autocomplete="username">' +
        '<label for="am-dn-pass">Mật khẩu</label>' +
        '<input type="password" id="am-dn-pass" placeholder="Nhập mật khẩu" autocomplete="current-password">' +
        '<label class="am-show"><input type="checkbox" id="am-dn-hien"> <i class="fa-regular fa-eye"></i> Hiện mật khẩu</label>' +
        '<button type="button" class="am-btn" id="amBtnDN"><i class="fa-solid fa-right-to-bracket"></i> Đăng nhập</button>' +
        '<p class="am-msg" id="amMsgDN" role="alert"></p>' +
        '<p class="am-switch">Chưa có tài khoản? <a href="#" id="amToDK">Đăng ký ngay</a></p>' +
      '</div>' +

      '<div id="amPanelDK" style="display:none">' +
        '<label for="am-dk-hoten">Họ tên</label>' +
        '<input type="text" id="am-dk-hoten" placeholder="Nguyễn Văn A" autocomplete="name">' +
        '<label for="am-dk-sdt">Tài khoản (số điện thoại)</label>' +
        '<input type="tel" id="am-dk-sdt" placeholder="10 chữ số, bắt đầu bằng 0" maxlength="10" inputmode="numeric" autocomplete="tel">' +
        '<label for="am-dk-email">Email</label>' +
        '<input type="email" id="am-dk-email" placeholder="Nhập email (không bắt buộc)" autocomplete="email">' +
        '<label for="am-dk-diachi">Địa chỉ giao hàng</label>' +
        '<input type="text" id="am-dk-diachi" placeholder="Số nhà, đường, phường/xã, quận/huyện" autocomplete="street-address">' +
        '<label for="am-dk-mk">Mật khẩu</label>' +
        '<input type="password" id="am-dk-mk" placeholder="Tối thiểu 6 ký tự" autocomplete="new-password">' +
        '<label for="am-dk-lai">Xác nhận mật khẩu</label>' +
        '<input type="password" id="am-dk-lai" placeholder="Nhập lại mật khẩu" autocomplete="new-password">' +
        '<label class="am-show"><input type="checkbox" id="am-dk-hien"> <i class="fa-regular fa-eye"></i> Hiện mật khẩu</label>' +
        '<button type="button" class="am-btn" id="amBtnDK"><i class="fa-solid fa-user-plus"></i> Tạo tài khoản</button>' +
        '<p class="am-msg" id="amMsgDK" role="alert"></p>' +
        '<p class="am-switch">Đã có tài khoản? <a href="#" id="amToDN">Đăng nhập</a></p>' +
      '</div>' +
      '<p class="am-note">Bản demo đăng nhập dành cho website tĩnh.</p>' +
    '</div>';

    function $(id) { return document.getElementById(id); }
    var overlay, onAuthPage = /taikhoan\.html/i.test(location.pathname);

    function tab(t) {
        var dk = (t === 'dangky');
        $('amPanelDN').style.display = dk ? 'none' : 'block';
        $('amPanelDK').style.display = dk ? 'block' : 'none';
        $('amTabDN').classList.toggle('active', !dk);
        $('amTabDK').classList.toggle('active', dk);
    }
    function msg(id, text, ok) {
        var m = $(id); m.textContent = text; m.className = 'am-msg ' + (ok ? 'ok' : 'loi');
    }
    function loi(panelId, msgId, text, inputId) {
        var inputs = $(panelId).querySelectorAll('input');
        for (var i = 0; i < inputs.length; i++) inputs[i].classList.remove('sai');
        msg(msgId, text, false);
        if (inputId) { var o = $(inputId); o.classList.add('sai'); o.focus(); }
    }
    function moHop(t) {
        tab(t || 'dangnhap');
        msg('amMsgDN', '', true); msg('amMsgDK', '', true);
        overlay.classList.add('show');
        document.body.style.overflow = 'hidden';
        var f = $(t === 'dangky' ? 'am-dk-hoten' : 'am-dn-sdt'); if (f) setTimeout(function () { f.focus(); }, 50);
    }
    function dongHop() {
        overlay.classList.remove('show');
        document.body.style.overflow = '';
        if (onAuthPage) window.location.href = 'index.html';
    }
    window.moDangNhap = moHop;

    document.addEventListener('DOMContentLoaded', function () {
        overlay = document.createElement('div');
        overlay.className = 'am-overlay';
        overlay.innerHTML = HTML;
        document.body.appendChild(overlay);

        // Mở hộp khi bấm các link Đăng nhập / Đăng ký trên menu
        document.addEventListener('click', function (e) {
            var a = e.target.closest ? e.target.closest('a[href^="taikhoan.html"]') : null;
            if (!a) return;
            e.preventDefault();
            var menu = document.querySelector('.menu'); if (menu) menu.classList.remove('open');
            moHop(/tab=dangky/.test(a.getAttribute('href')) ? 'dangky' : 'dangnhap');
        });

        $('amClose').addEventListener('click', dongHop);
        overlay.addEventListener('mousedown', function (e) { if (e.target === overlay) dongHop(); });
        document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && overlay.classList.contains('show')) dongHop(); });
        $('amTabDN').addEventListener('click', function () { tab('dangnhap'); });
        $('amTabDK').addEventListener('click', function () { tab('dangky'); });
        $('amToDK').addEventListener('click', function (e) { e.preventDefault(); tab('dangky'); });
        $('amToDN').addEventListener('click', function (e) { e.preventDefault(); tab('dangnhap'); });

        ['am-dn-sdt', 'am-dk-sdt'].forEach(function (id) {
            $(id).addEventListener('input', function () { this.value = this.value.replace(/\D/g, ''); });
        });
        $('am-dn-hien').addEventListener('change', function () { $('am-dn-pass').type = this.checked ? 'text' : 'password'; });
        $('am-dk-hien').addEventListener('change', function () { $('am-dk-mk').type = $('am-dk-lai').type = this.checked ? 'text' : 'password'; });

        // ----- ĐĂNG NHẬP -----
        $('amBtnDN').addEventListener('click', function () {
            var user = $('am-dn-sdt').value.trim(), pass = $('am-dn-pass').value;
            var ds = JSON.parse(localStorage.getItem('taikhoan_Storage')) || [];
            var e = function (t, id) { loi('amPanelDN', 'amMsgDN', t, id); };
            if (user === '') return e('Bạn vui lòng nhập số điện thoại nhé!', 'am-dn-sdt');
            if (!/^0\d{9}$/.test(user)) return e('Số điện thoại gồm 10 chữ số và bắt đầu bằng số 0.', 'am-dn-sdt');
            if (pass === '') return e('Bạn vui lòng nhập mật khẩu nhé!', 'am-dn-pass');
            var tk = ds.filter(function (a) { return a.sdt === user; })[0];
            if (!tk) return e('Số điện thoại này chưa đăng ký. Hãy chuyển sang tab Đăng ký nhé.', 'am-dn-sdt');
            if (tk.matkhau !== pass) return e('Mật khẩu chưa đúng, bạn thử lại nhé.', 'am-dn-pass');

            localStorage.setItem('nguoidung_Storage', tk.hoten);
            localStorage.setItem('nguoidung_sdt', tk.sdt);
            msg('amMsgDN', 'Đăng nhập thành công! Chúc bạn một bữa ăn thật ngon miệng.', true);
            this.disabled = true;
            var next = new URLSearchParams(location.search).get('next');
            if (!next || !/^[\w\-]+\.html$/.test(next)) next = 'index.html';
            setTimeout(function () {
                if (onAuthPage) window.location.href = next; else window.location.reload();
            }, 900);
        });

        // ----- ĐĂNG KÝ -----
        $('amBtnDK').addEventListener('click', function () {
            var hoten = $('am-dk-hoten').value.trim().replace(/\s+/g, ' ');
            var sdt = $('am-dk-sdt').value.trim();
            var email = $('am-dk-email').value.trim();
            var diachi = $('am-dk-diachi').value.trim().replace(/\s+/g, ' ');
            var mk = $('am-dk-mk').value, lai = $('am-dk-lai').value;
            var ds = JSON.parse(localStorage.getItem('taikhoan_Storage')) || [];
            var e = function (t, id) { loi('amPanelDK', 'amMsgDK', t, id); };
            if (hoten.length < 2) return e('Bạn vui lòng nhập họ tên nhé!', 'am-dk-hoten');
            if (sdt === '') return e('Bạn vui lòng nhập số điện thoại nhé!', 'am-dk-sdt');
            if (!/^0\d{9}$/.test(sdt)) return e('Số điện thoại gồm 10 chữ số và bắt đầu bằng số 0.', 'am-dk-sdt');
            if (email !== '' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return e('Email chưa đúng định dạng.', 'am-dk-email');
            if (diachi.length < 10) return e('Bạn ghi rõ địa chỉ giao hàng (số nhà, đường, quận/huyện) nhé.', 'am-dk-diachi');
            if (mk.length < 6) return e('Mật khẩu cần ít nhất 6 ký tự.', 'am-dk-mk');
            if (mk === sdt) return e('Mật khẩu không nên trùng với số điện thoại.', 'am-dk-mk');
            if (mk !== lai) return e('Mật khẩu nhập lại chưa khớp.', 'am-dk-lai');
            if (ds.some(function (a) { return a.sdt === sdt; })) return e('Số điện thoại này đã đăng ký. Hãy chuyển sang tab Đăng nhập nhé.', 'am-dk-sdt');

            ds.push({ hoten: hoten, sdt: sdt, email: email, diachi: diachi, matkhau: mk });
            localStorage.setItem('taikhoan_Storage', JSON.stringify(ds));
            msg('amMsgDK', 'Đăng ký thành công! Đang chuyển sang đăng nhập...', true);
            this.disabled = true;
            var btn = this;
            setTimeout(function () {
                tab('dangnhap');
                $('am-dn-sdt').value = sdt; $('am-dn-pass').value = ''; $('am-dn-pass').focus();
                msg('amMsgDN', 'Tạo tài khoản thành công! Hãy nhập mật khẩu để đăng nhập.', true);
                btn.disabled = false;
            }, 1000);
        });

        // Enter để gửi
        overlay.addEventListener('keydown', function (e) {
            if (e.key !== 'Enter' || e.target.tagName !== 'INPUT' || e.target.type === 'checkbox') return;
            $($('amPanelDN').style.display === 'none' ? 'amBtnDK' : 'amBtnDN').click();
        });

        // Trang taikhoan.html: tự mở hộp thoại
        if (onAuthPage) moHop(new URLSearchParams(location.search).get('tab') === 'dangky' ? 'dangky' : 'dangnhap');
    });
})();

// ===== Tên món luôn nằm trên 1 hàng: tự thu nhỏ chữ cho vừa khung thẻ =====
(function () {
    var chờ = false;
    function fitTen() {
        chờ = false;
        var ds = document.querySelectorAll('.col3:not(.news-card) h2');
        for (var i = 0; i < ds.length; i++) {
            var h = ds[i];
            h.style.fontSize = '';
            var fs = parseFloat(getComputedStyle(h).fontSize);
            while (h.scrollWidth > h.clientWidth && fs > 13) { fs -= 0.5; h.style.fontSize = fs + 'px'; }
            h.title = h.textContent;
        }
    }
    function hen() { if (!chờ) { chờ = true; requestAnimationFrame(fitTen); } }
    document.addEventListener('DOMContentLoaded', function () {
        hen();
        new MutationObserver(hen).observe(document.body, { childList: true, subtree: true });
    });
    window.addEventListener('load', hen);
    window.addEventListener('resize', hen);
})();

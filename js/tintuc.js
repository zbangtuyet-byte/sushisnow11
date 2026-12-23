// 1. MẢNG DỮ LIỆU TIN TỨC (mỗi bài có id, nội dung chi tiết và món liên quan spId trong ds.js)
const newsData = [
    {
        id: 1, spId: 1, image: "image/sp1.jpg",
        title: "Sashimi Sò Lông Tươi Sống – Tuyển Chọn Từ Đại Dương",
        description: "Khám phá vị giòn ngọt, mát lành đậm đà của sashimi sò lông nhập khẩu cao cấp, mang cả hơi thở đại dương đến bàn ăn tại Sushi Snow...",
        date: "24/10/2026",
        content: [
            "Sò lông là một trong những nguyên liệu được giới sành ăn Nhật Bản yêu thích nhờ phần thịt giòn ngọt và hương vị biển thanh mát. Tại Sushi Snow, sò lông được nhập về trong ngày, giữ lạnh nghiêm ngặt và chỉ sơ chế khi khách gọi món để giữ trọn độ tươi.",
            "##Cách thưởng thức chuẩn vị",
            "Sashimi sò lông được bày cùng rong biển và lá tía tô để cân bằng vị ngọt đậm của hải sản. Bạn nên chấm nhẹ với nước tương và một chút wasabi, ăn kèm vài lát gừng hồng để làm sạch vị giác giữa các miếng.",
            "Món ăn phù hợp cho cả bữa tối nhẹ nhàng lẫn buổi tụ họp bạn bè. Hãy thử một phần ngay hôm nay để cảm nhận sự khác biệt của hải sản tươi chuẩn Nhật."
        ]
    },
    {
        id: 2, spId: 2, image: "image/sp2.jpg",
        title: "Nigiri Sò Ngọt – Tinh Hoa Ẩm Thực Nhật",
        description: "Vị ngọt tự nhiên của thịt sò tươi hòa quyện cùng lớp cơm Nhật dẻo thơm, tạo nên miếng nigiri tròn vị và để lại dư vị khó quên...",
        date: "22/10/2026",
        content: [
            "Nigiri là kiểu sushi giản dị nhưng đòi hỏi kỹ thuật cao: nắm cơm phải vừa tay, tơi nhưng không rời, và lát hải sản phải được cắt đúng độ dày. Nigiri sò ngọt của Sushi Snow là minh chứng cho sự cân bằng ấy.",
            "##Điều làm nên miếng nigiri ngon",
            "Gạo Nhật được nấu vừa chín, trộn giấm sushi theo công thức riêng của nhà hàng, giữ ấm ở nhiệt độ cơ thể để cơm hòa quyện với thịt sò. Mỗi miếng được đặt thêm chút wasabi ở giữa và dùng kèm gừng hồng.",
            "Hãy ăn nigiri trong vòng vài giây sau khi được dọn ra, chấm phần hải sản vào nước tương thay vì phần cơm để giữ trọn hương vị."
        ]
    },
    {
        id: 3, spId: 3, image: "image/sp3.jpg",
        title: "Bí Quyết Cá Nướng Muối Chuẩn Vị Nhật",
        description: "Cá tươi nguyên con được nướng muối theo lối truyền thống, giữ trọn vị ngọt thanh tự nhiên trong từng thớ thịt mềm mọng...",
        date: "20/10/2026",
        content: [
            "Shioyaki – cá nướng muối – là món ăn quen thuộc trong bữa cơm gia đình Nhật. Bí quyết nằm ở sự đơn giản: cá thật tươi, muối vừa đủ và lửa nướng đều tay.",
            "##Ba bước tạo nên món cá hoàn hảo",
            "Đầu tiên, cá được làm sạch và ướp muối khoảng 20 phút để thịt săn lại. Tiếp đến, cá được nướng trên lửa vừa để da giòn mà thịt bên trong vẫn mềm mọng. Cuối cùng, món ăn được dùng nóng cùng chanh tươi và củ cải bào để giảm béo, tăng vị thanh.",
            "Một phần cá nướng muối kèm cơm trắng và canh miso là bữa ăn trọn vẹn cho ngày bận rộn."
        ]
    },
    {
        id: 4, spId: 4, image: "image/sp4.jpg",
        title: "Salad Bò Nướng Thanh Mát Cho Bữa Ăn Cân Bằng",
        description: "Thịt bò nướng mềm mọng kết hợp rau củ xanh giòn và sốt trộn đặc trưng, vừa ngon miệng vừa giúp bữa ăn thêm nhẹ nhàng, đủ chất...",
        date: "18/10/2026",
        content: [
            "Nếu bạn muốn một bữa ăn nhẹ nhưng vẫn đủ chất, salad bò nướng là lựa chọn đáng thử. Thịt bò được áp chảo vừa tới, giữ độ mềm và vị ngọt tự nhiên.",
            "##Sự kết hợp hài hòa",
            "Rau xanh giòn, hành tây thái sợi và trứng luộc được trộn cùng sốt đặc trưng của Sushi Snow, tạo nên vị chua nhẹ, béo thanh và rất dễ ăn. Món này phù hợp làm khai vị hoặc dùng như bữa chính cho người ăn kiêng nhẹ.",
            "Bạn có thể kết hợp salad với một phần sushi cuộn để có bữa trưa đủ năng lượng cho buổi chiều làm việc."
        ]
    },
    {
        id: 5, spId: 5, image: "image/sp5.jpg",
        title: "Ra Mắt Set Cơm Trưa Bò Teppanyaki",
        description: "Cơm trưa bò áp chảo nóng hổi đi cùng salad tươi, canh miso ấm bụng và món tráng miệng thanh mát, tất cả với mức giá vô cùng dễ thương...",
        date: "15/10/2026",
        content: [
            "Sushi Snow vừa giới thiệu set cơm trưa bò teppanyaki dành cho khách văn phòng và những ai muốn một bữa trưa nhanh, ngon, đầy đủ.",
            "##Trong set gồm gì?",
            "Mỗi set có bò áp chảo nóng hổi, cơm trắng, salad tươi, canh miso ấm bụng, đậu hũ và một món tráng miệng thanh mát. Hiện món đang có ưu đãi giảm giá nên rất phù hợp để bạn thử.",
            "Với nhóm đồng nghiệp, bạn có thể tham khảo combo cơm trưa văn phòng để đặt chung cho cả team và tiết kiệm hơn."
        ]
    },
    {
        id: 6, spId: 6, image: "image/sp6.jpg",
        title: "Đầu Cá Hồi Nướng Muối Sốt Nhật Bản",
        description: "Đầu cá hồi nướng thơm phức, da giòn rụm, thịt béo ngậy, thưởng thức cùng chanh tươi và củ cải bào thanh mát – ngon khó cưỡng...",
        date: "12/10/2026",
        content: [
            "Ít người biết rằng phần đầu cá hồi lại là nơi chứa nhiều thịt béo và gelatin nhất. Người Nhật rất chuộng món này vì hương vị đậm đà và độ mềm tan.",
            "##Cách ăn đúng điệu",
            "Đầu cá được nướng muối đến khi da giòn thơm, dọn cùng chanh tươi và củ cải bào. Bạn nên vắt chút chanh trước khi ăn để vị béo trở nên thanh hơn, rồi gỡ từng phần thịt quanh má và xương.",
            "Đây là món lý tưởng để chia sẻ trong buổi tụ họp, đặc biệt khi dùng kèm một ly trà nóng hoặc nước ngọt mát lạnh."
        ]
    },
    {
        id: 7, spId: 7, image: "image/sp7.jpg",
        title: "California Roll Trứng Cua Hấp Dẫn",
        description: "Cuộn sushi phủ đầy trứng cua tobiko giòn tan, quyện bơ sáp béo mịn và vị thanh mát, luôn là lựa chọn số 1 của thực khách...",
        date: "10/10/2026",
        content: [
            "California Roll là món sushi cuộn được yêu thích nhờ hương vị dễ ăn, phù hợp với cả người lần đầu thử món Nhật. Cuộn rong biển ôm bơ béo mịn, thanh cua ngọt và trứng cuộn.",
            "##Điểm nhấn là lớp trứng giòn",
            "Bên ngoài cuộn được phủ lớp trứng tôm giòn sật, tạo cảm giác vui miệng với mỗi miếng cắn. Vị béo của bơ cân bằng cùng chút chua nhẹ của giấm sushi khiến món ăn không hề ngán.",
            "California Roll là lựa chọn hoàn hảo cho tiệc nhỏ. Bạn có thể đặt combo cuộn party để có số lượng lớn với giá ưu đãi."
        ]
    }
];

// Chống chèn mã HTML lạ từ tham số trên URL
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }

function xemTin(id) { window.location.href = "tintuc-chitiet.html?id=" + id; }

// 2. DANH SÁCH TIN TỨC (tintuc.html)
function renderNews() {
    const container = document.getElementById("shownews");
    if (!container) return;

    let htmlContent = "";
    newsData.forEach(item => {
        htmlContent += `
            <div class="col3 news-card">
                <img src="${item.image}" alt="${item.title}" onclick="xemTin(${item.id})">
                <h2 onclick="xemTin(${item.id})">${item.title}</h2>
                <p>${item.description}</p>
                <h3>${item.date}</h3>
                <a class="fm" href="tintuc-chitiet.html?id=${item.id}">Chi tiết</a>
            </div>
        `;
    });
    container.innerHTML = htmlContent;
}

// 3. TRANG CHI TIẾT TIN (tintuc-chitiet.html?id=3)
function renderNewsDetail() {
    const box = document.getElementById("news-detail");
    if (!box) return;

    let id = Number(new URLSearchParams(location.search).get("id"));
    let idx = newsData.findIndex(n => n.id === id);
    if (idx === -1) {
        box.innerHTML = `<p class="cart-empty">Không tìm thấy bài viết. <a href="tintuc.html">Quay lại trang tin tức</a></p>`;
        return;
    }
    let n = newsData[idx];
    document.title = n.title + " - Sushi Snow";

    let body = n.content.map(p => p.startsWith("##") ? `<h3>${p.slice(2)}</h3>` : `<p>${p}</p>`).join("");
    let truoc = newsData[idx - 1], sau = newsData[idx + 1];

    let lienQuan = newsData.filter(x => x.id !== n.id).slice(0, 3).map(x => `
        <div class="col3 news-card">
            <img src="${x.image}" alt="${x.title}" onclick="xemTin(${x.id})">
            <h2 onclick="xemTin(${x.id})">${x.title}</h2>
            <h3>${x.date}</h3>
            <a class="fm" href="tintuc-chitiet.html?id=${x.id}">Chi tiết</a>
        </div>`).join("");

    box.innerHTML = `
        <div class="news-crumb"><a href="index.html">Trang chủ</a> / <a href="tintuc.html">Tin tức</a> / Chi tiết</div>
        <h1>${n.title}</h1>
        <div class="news-meta"><i class="fa-regular fa-calendar"></i> ${n.date} &nbsp;|&nbsp; <i class="fa-solid fa-user"></i> Sushi Snow</div>
        <img class="news-hero" src="${n.image}" alt="${n.title}">
        <div class="news-body">${body}</div>
        <div class="news-cta">
            <span><b>Muốn thử ngay?</b> Xem chi tiết món và đặt hàng tại Sushi Snow.</span>
            <a href="detail.html?id=${n.spId}">Xem món &amp; đặt hàng</a>
        </div>
        <div class="news-nav">
            ${truoc ? `<a href="tintuc-chitiet.html?id=${truoc.id}">← ${truoc.title}</a>` : `<span></span>`}
            ${sau ? `<a href="tintuc-chitiet.html?id=${sau.id}" style="text-align:right">${sau.title} →</a>` : `<span></span>`}
        </div>
        <div class="news-related">
            <h2>Tin tức khác</h2>
            <div class="row product-list">${lienQuan}</div>
        </div>`;
}

// 4. KHI TRANG TẢI XONG
$(document).ready(function() {
    renderNews();
    renderNewsDetail();

    $("#btnTat").click(function() {
        $("#login").hide();
    });
});

// 5. BANNER SLIDER (chỉ chạy khi trang có banner)
let arr = [
    "image/banner1.webp",
    "image/banner2.webp",
    "image/banner3.webp"
];
let i = 0;

function showBanner() {
    let bannerElement = document.getElementById("banner");
    if (bannerElement) {
        bannerElement.src = arr[i];
    }
}

function left() {
    i--;
    if (i < 0) {
        i = arr.length - 1;
    }
    showBanner();
}

function right() {
    i++;
    if (i >= arr.length) {
        i = 0;
    }
    showBanner();
}

if (document.getElementById("banner")) setInterval(right, 3000);

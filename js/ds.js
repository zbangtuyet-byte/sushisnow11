let ds = [
    { id: 1, ten: 'Sashimi Sò Lông Tươi Sống', gia: 85000, giam: 20, hinh: 'sp1.jpg', mota: 'Sò lông tươi giòn ngọt, mát lành đậm vị biển, bày cùng rong biển và lá tía tô', loai: 'sashimi' },
    { id: 2, ten: 'Nigiri Sò Ngọt', gia: 65000, hinh: 'sp2.jpg', mota: 'Thịt sò ngọt tự nhiên đặt trên nắm cơm Nhật dẻo thơm, ăn kèm wasabi và gừng hồng', loai: 'sushi' },
    { id: 3, ten: 'Cá Nướng Muối Kiểu Nhật', gia: 90000, hinh: 'sp3.jpg', mota: 'Cá nguyên con nướng muối theo lối truyền thống, thịt mềm mọng, dùng kèm chanh tươi', loai: 'món nướng' },
    { id: 4, ten: 'Salad Bò Nướng', gia: 75000, hinh: 'sp4.jpg', mota: 'Thịt bò nướng mềm mọng cùng rau củ xanh giòn, hành tây thái sợi và trứng luộc', loai: 'món nướng' },
    { id: 5, ten: 'Set Cơm Trưa Bò Teppanyaki', gia: 120000, giam: 15, hinh: 'sp5.jpg', mota: 'Bò áp chảo nóng hổi, cơm trắng, salad, canh miso, đậu hũ và món tráng miệng', loai: 'set' },
    { id: 6, ten: 'Đầu Cá Hồi Nướng Muối', gia: 95000, hinh: 'sp6.jpg', mota: 'Đầu cá hồi nướng thơm phức, da giòn thịt béo, dùng cùng chanh và củ cải bào', loai: 'món nướng' },
    { id: 7, ten: 'Sushi Cuộn California', gia: 75000, hinh: 'sp7.jpg', mota: 'Cuộn rong biển ôm bơ béo mịn, thanh cua ngọt, trứng cuộn và trứng tôm giòn sật', loai: 'sushi' },
    { id: 8, ten: 'Cơm Chirashi Hải Sản', gia: 130000, hinh: 'sp8.jpg', mota: 'Tô cơm Nhật phủ cá hồi, cá ngừ, tôm, trứng cuộn và lươn nướng', loai: 'sushi' },
    { id: 9, ten: 'Sashimi Cá Ngừ Đại Dương', gia: 95000, hinh: 'sp9.jpg', mota: 'Từng lát cá ngừ cắt dày dặn, săn chắc và mát lành, đậm vị biển cả', loai: 'sashimi' },
    { id: 10, ten: 'Sashimi Cá Ngừ Béo & Cá Cam', gia: 110000, hinh: 'sp10.jpg', mota: 'Cá ngừ béo mềm tan cùng cá cam ngọt thanh, bày trên đá lạnh', loai: 'sashimi' },
    { id: 11, ten: 'Sashimi Cá Ngừ Mỡ Vân Đá Lạnh', gia: 150000, hinh: 'sp11.jpg', mota: 'Cá ngừ mỡ vân đỏ hồng béo ngậy, ăn kèm rong biển tươi và wasabi', loai: 'sashimi' },
    { id: 12, ten: 'Set Sushi Sashimi Mix Đặc Biệt', gia: 220000, giam: 10, hinh: 'sp12.jpg', mota: 'Đĩa mix sashimi, nigiri và cuộn trứng cá cam, dành cho nhóm bạn và gia đình', loai: 'set' },
    { id: 13, ten: 'Sashimi Cá Ngừ Béo Tô Đá', gia: 130000, hinh: 'sp13.jpg', mota: 'Cá ngừ béo và cá cam thái lát mỏng, bày trên đá bào mát lạnh', loai: 'sashimi' },
    { id: 14, ten: 'Set Nigiri Thượng Hạng', gia: 160000, giam: 25, hinh: 'sp14.jpg', mota: 'Nigiri và gunkan tuyển chọn: cá hồi, cá ngừ, lươn, tôm, trứng cá hồi, nhím biển', loai: 'sushi' },
    { id: 15, ten: 'Set Sushi Sashimi Đĩa Trắng', gia: 200000, hinh: 'sp15.jpg', mota: 'Sashimi, nigiri, cuộn trứng cá cam và tôm trên đĩa trắng, đủ vị cho hai người', loai: 'set' },
    { id: 16, ten: 'Set Sushi Sashimi Tổng Hợp', gia: 180000, hinh: 'sp16.jpg', mota: 'Đĩa sashimi đầy đặn gồm cá hồi, cá ngừ, tôm và cuộn trứng cá, thưởng thức một lần là mê', loai: 'set' },
    { id: 17, ten: 'Sashimi Hồi Ngừ Thanh Cua', gia: 140000, hinh: 'sp17.jpg', mota: 'Cá hồi, cá ngừ, cá trắng và thanh cua xếp cùng lá tía tô, chanh tươi và hoa gừng hồng', loai: 'sashimi' },
    { id: 18, ten: 'Nigiri Lươn Nướng & Tôm Ngọt', gia: 110000, hinh: 'sp18.jpg', mota: 'Nigiri lươn nướng sốt ngọt, tôm ngọt và cá ngừ đỏ trên nắm cơm Nhật dẻo thơm', loai: 'sushi' },
    { id: 19, ten: 'Gunkan Nhím Biển & Trứng Cá Hồi', gia: 125000, hinh: 'sp19.jpg', mota: 'Gunkan nhím biển béo ngậy và trứng cá hồi căng mọng, ăn kèm wasabi và gừng hồng', loai: 'sushi' },
    { id: 20, ten: 'Set Nigiri & Cuộn Trứng Cá Cam', gia: 170000, hinh: 'sp20.jpg', mota: 'Nigiri tôm, cá ngừ, cá hồi cùng cuộn phủ trứng cá cam giòn tan và sốt mayo béo nhẹ', loai: 'set' },
    { id: 21, ten: 'Bò Teppanyaki Tỏi Chiên Giòn', gia: 115000, hinh: 'sp21.jpg', mota: 'Bò áp chảo trên đĩa gang nóng hổi, rắc tỏi chiên giòn, ăn kèm bông cải và cà rốt', loai: 'món nướng' },
    { id: 22, ten: 'Sashimi Cá Cam Hamachi', gia: 105000, hinh: 'sp22.jpg', mota: 'Cá cam thái lát dày, thịt ngọt thanh mềm mịn, bày trên đá bào cùng wasabi tươi', loai: 'sashimi' },
    { id: 23, ten: 'Rong Biển Tươi Mát Lạnh', gia: 60000, hinh: 'sp23.jpg', mota: 'Rong biển xanh và đỏ tươi giòn sần sật, dùng kèm sashimi cho bữa ăn thanh mát', loai: 'khai vị' },
    { id: 24, ten: 'Salad Rau Củ Kiểu Nhật', gia: 55000, hinh: 'sp24.jpg', mota: 'Xà lách, cà chua, cà rốt và bắp cải tím tươi giòn, trộn sốt mè thanh nhẹ', loai: 'khai vị' }
];

// Giá sau giảm (món không có "giam" thì giữ nguyên giá)
function giaBan(sp) {
    return sp.giam ? Math.round(sp.gia * (100 - sp.giam) / 100) : sp.gia;
}

// HTML hiển thị giá: có giảm thì gạch giá cũ + giá mới + nhãn -x%
function hienGia(sp) {
    let f = n => Number(n).toLocaleString('vi-VN') + ' đ';
    if (!sp.giam) return f(sp.gia);
    return `<span style="text-decoration:line-through;color:#999;font-size:0.7em;font-weight:normal">${f(sp.gia)}</span> ${f(giaBan(sp))} <span style="background:#c0392b;color:#fff;font-size:0.6em;padding:2px 6px;border-radius:4px;vertical-align:middle">-${sp.giam}%</span>`;
}

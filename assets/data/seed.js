const questionsFor = (brand) => [
  {
    key: "product",
    label: "Sản phẩm (Product)",
    hint: "Khách hàng mua gì? Danh mục, bao bì, lợi ích nổi bật của " + brand + "?"
  },
  {
    key: "price",
    label: "Giá (Price)",
    hint: "Mức giá, chiến lược giá và ưu đãi của " + brand + "?"
  },
  {
    key: "place",
    label: "Phân phối (Place)",
    hint: "Kênh bán và điểm tiếp cận khách hàng của " + brand + "?"
  },
  {
    key: "promotion",
    label: "Truyền thông (Promotion)",
    hint: "Hoạt động quảng bá, xúc tiến và thông điệp của " + brand + "?"
  }
];

export const SEED = {
  users: [
    {
      id: 1,
      name: "Nguyễn Nam Khánh",
      role: "student",
      email: "khanh.nam@e.tlu.edu.vn",
      password: "123456",
      studentCode: "2551271167",
      className: "67CNTT1",
      status: "active",
      createdAt: "2026-09-01T08:00:00.000Z"
    },
    {
      id: 2,
      name: "Trần Thị Bình",
      role: "student",
      email: "binh.tran@e.tlu.edu.vn",
      password: "123456",
      studentCode: "2551272002",
      className: "67CNTT1",
      status: "active",
      createdAt: "2026-09-01T08:00:00.000Z"
    },
    {
      id: 3,
      name: "Lê Hoàng Cường",
      role: "student",
      email: "cuong.le@e.tlu.edu.vn",
      password: "123456",
      studentCode: "2551272003",
      className: "67CNTT2",
      status: "active",
      createdAt: "2026-09-02T08:00:00.000Z"
    },
    {
      id: 4,
      name: "TS. Phạm Minh Dũng",
      role: "teacher",
      email: "dung.pham@e.tlu.edu.vn",
      password: "123456",
      title: "Giảng viên",
      status: "active",
      createdAt: "2026-08-20T08:00:00.000Z"
    },
    {
      id: 5,
      name: "Quản trị viên",
      role: "admin",
      email: "admin@e.tlu.edu.vn",
      password: "123456",
      title: "Quản trị hệ thống",
      status: "active",
      createdAt: "2026-08-15T08:00:00.000Z"
    }
  ],

  courses: [
    {
      id: 1,
      code: "MKT201",
      name: "Marketing căn bản",
      description:
        "Học phần giới thiệu tư duy marketing hiện đại: phân tích môi trường, phân khúc – định vị, chiến lược 4P và hành trình khách hàng.",
      lecturerId: 4,
      credits: 3,
      semester: "Học kỳ 1 - 2026-2027",
      status: "active",
      createdAt: "2026-08-25T08:00:00.000Z"
    }
  ],

  topics: [
    {
      id: 1,
      courseId: 1,
      order: 1,
      title: "Chương 1: Tổng quan Marketing",
      summary: "Khái niệm, vai trò của marketing và quy trình marketing hiện đại: từ nghiên cứu thị trường đến tạo giá trị cho khách hàng.",
      example: "Vinamilk định vị sữa tươi sạch 100% đáp ứng nhu cầu dinh dưỡng hằng ngày của gia đình Việt.",
      lessons: 5,
      durationMinutes: 45,
      icon: "🧭",
      status: "published",
      updatedAt: "2026-09-05T08:00:00.000Z"
    },
    {
      id: 2,
      courseId: 1,
      order: 2,
      title: "Chương 2: Phân khúc & Định vị (STP)",
      summary: "Chia thị trường thành các phân khúc, lựa chọn phân khúc mục tiêu và định vị thương hiệu trong tâm trí khách hàng.",
      example: "Highlands Coffee nhắm đến sinh viên và dân văn phòng thành thị muốn không gian làm việc thoải mái.",
      lessons: 6,
      durationMinutes: 60,
      icon: "🎯",
      status: "published",
      updatedAt: "2026-09-10T08:00:00.000Z"
    },
    {
      id: 3,
      courseId: 1,
      order: 3,
      title: "Chương 3: Chiến lược 4P",
      summary: "Phối thức marketing: Sản phẩm (Product), Giá (Price), Phân phối (Place) và Truyền thông (Promotion).",
      example: "Ecom Coffee kết hợp cà phê hạt rang xay (Product), giá sinh viên (Price), bán tại trường & online (Place) và voucher mạng xã hội (Promotion).",
      lessons: 8,
      durationMinutes: 90,
      icon: "🧩",
      status: "published",
      updatedAt: "2026-09-15T08:00:00.000Z"
    },
    {
      id: 4,
      courseId: 1,
      order: 4,
      title: "Chương 4: Customer Journey & Đo lường",
      summary: "Hành trình khách hàng qua 5 giai đoạn, điểm chạm cảm xúc và các chỉ số đo lường hiệu quả marketing.",
      example: "Shopee tối ưu hành trình từ quảng cáo flash sale đến trải nghiệm freeship và nhắc mua lại qua app.",
      lessons: 5,
      durationMinutes: 55,
      icon: "🗺️",
      status: "published",
      updatedAt: "2026-09-20T08:00:00.000Z"
    },
    {
      id: 5,
      courseId: 1,
      order: 5,
      title: "Chương 5: Thương hiệu & Truyền thông tích hợp",
      summary: "Xây dựng thương hiệu và phối hợp các kênh truyền thông (IMC) để tạo trải nghiệm nhất quán cho khách hàng.",
      example: "Coolmate đồng bộ thông điệp thương hiệu trên website D2C, sàn TMĐT và chuỗi video ngắn TikTok.",
      lessons: 4,
      durationMinutes: 50,
      icon: "📣",
      status: "published",
      updatedAt: "2026-09-25T08:00:00.000Z"
    }
  ],

  segments: [
    {
      id: 1,
      name: "Sinh viên năng động",
      emoji: "🎒",
      age: "18–24",
      income: "Dưới 5 triệu/tháng",
      share: 28,
      x: 0.3,
      y: 0.32,
      color: "#6366f1",
      quote: "Học và trải nghiệm, nhưng giá phải hợp lý với sinh viên.",
      needs: "Sản phẩm tiện lợi, giá sinh viên, ưu đãi theo nhóm; thông tin nhanh, dễ hiểu trên mạng xã hội.",
      painPoints: "Ngân sách hạn chế, ít thời gian, sợ mua phải hàng kém chất lượng không rõ nguồn gốc.",
      behavior: "Mua theo trải nghiệm bạn bè giới thiệu, thích thử sản phẩm mới và chia sẻ trong nhóm học tập.",
      channels: "Facebook, TikTok, Zalo, cửa hàng gần trường."
    },
    {
      id: 2,
      name: "Gen Z sống ảo",
      emoji: "📱",
      age: "16–24",
      income: "Phụ thuộc gia đình",
      share: 22,
      x: 0.74,
      y: 0.3,
      color: "#ec4899",
      quote: "Mua vì câu chuyện và phong cách sống mà thương hiệu mang lại.",
      needs: "Mẫu mã đẹp, thương hiệu có câu chuyện, sản phẩm tạo được nội dung để chia sẻ lên mạng xã hội.",
      painPoints: "Dễ chán, xu hướng thay đổi nhanh, khó bị thuyết phục bằng quảng cáo truyền thống.",
      behavior: "Phản ứng nhanh với video ngắn, ưu tiên thiết kế và cá tính thương hiệu hơn giá.",
      channels: "TikTok, Instagram, Shopee, KOL/KOC."
    },
    {
      id: 3,
      name: "Nhân viên văn phòng trẻ",
      emoji: "💼",
      age: "23–32",
      income: "8–20 triệu/tháng",
      share: 20,
      x: 0.62,
      y: 0.7,
      color: "#0ea5e9",
      quote: "Đắt một chút không sao, miễn là tiện và đáng tin cậy.",
      needs: "Chất lượng ổn định, dịch vụ nhanh, mua sắm online tiện lợi và tiết kiệm thời gian.",
      painPoints: "Thiếu thời gian, áp lực công việc, cần ra quyết định mua nhanh nhưng vẫn phải so sánh kỹ.",
      behavior: "Đọc đánh giá trước khi mua, trung thành nếu dịch vụ tốt và sẵn sàng trả giá cao hơn cho sự tiện lợi.",
      channels: "Website, Shopee/Lazada, email, LinkedIn, Facebook."
    },
    {
      id: 4,
      name: "Mẹ nội trợ hiện đại",
      emoji: "🏠",
      age: "28–45",
      income: "12–30 triệu/hộ gia đình",
      share: 18,
      x: 0.42,
      y: 0.74,
      color: "#f59e0b",
      quote: "Cả nhà cùng dùng nên phải an toàn, tiết kiệm và tiện mua.",
      needs: "Sản phẩm an toàn cho gia đình, giá trị sử dụng cao, mua theo combo và giao hàng nhanh.",
      painPoints: "Lo ngại hàng giả, ít thời gian đi chợ, muốn mua online nhưng cần nơi tin cậy.",
      behavior: "Tham khảo kinh nghiệm trong hội nhóm gia đình, trung thành với thương hiệu uy tín, chú trọng ưu đãi.",
      channels: "Facebook hội nhóm gia đình, Zalo, siêu thị, sàn thương mại điện tử."
    },
    {
      id: 5,
      name: "Người yêu thể thao",
      emoji: "🏃",
      age: "20–40",
      income: "8–25 triệu/tháng",
      share: 12,
      x: 0.78,
      y: 0.62,
      color: "#10b981",
      quote: "Đầu tư cho sức khỏe nên cần sản phẩm chuyên dụng, hiệu năng tốt.",
      needs: "Sản phẩm chuyên dụng, hiệu năng tốt, tư vấn chuyên môn và cộng đồng cùng đam mê.",
      painPoints: "Sợ mua nhầm size hoặc sản phẩm không phù hợp, thiếu nơi trải nghiệm thử trước khi mua.",
      behavior: "Theo dõi reviewer và chuyên gia, sẵn sàng trả giá cao cho chất lượng, tham gia cộng đồng thể thao.",
      channels: "YouTube, Strava, TikTok, website chuyên sản phẩm."
    }
  ],

  campaigns: [
    {
      id: 1,
      name: "Cà phê sạch Ecom",
      brand: "Ecom Coffee",
      industry: "F&B",
      icon: "☕",
      color: "amber",
      segmentId: 1,
      budget: 50000000,
      status: "running",
      isPublic: true,
      createdBy: 4,
      summary:
        "Chuỗi cà phê hạt rang xay nguyên chất hướng tới sinh viên và người làm văn phòng: hạt Việt chọn lọc, giá dễ tiếp cận, bán tại trường học và kênh online.",
      createdAt: "2026-11-02T08:00:00.000Z"
    },
    {
      id: 2,
      name: "Trà sữa Nhà Lá",
      brand: "Nhà Lá Tea",
      industry: "F&B",
      icon: "🌿",
      color: "emerald",
      segmentId: 2,
      budget: 80000000,
      status: "running",
      isPublic: true,
      createdBy: 4,
      summary:
        "Thương hiệu trà sữa tươi ủ lạnh với ly giấy thân thiện môi trường, hướng tới Gen Z yêu câu chuyện xanh và trải nghiệm đăng ảnh đẹp.",
      createdAt: "2026-11-05T08:00:00.000Z"
    },
    {
      id: 3,
      name: "Giày chạy VeloRun",
      brand: "VeloRun",
      industry: "Thể thao",
      icon: "👟",
      color: "indigo",
      segmentId: 5,
      budget: 250000000,
      status: "running",
      isPublic: true,
      createdBy: 4,
      summary:
        "Giày chạy bộ siêu nhẹ dành cho người mới tập chạy và dân chạy phong trào: đệm êm, giá tầm trung, gắn với cộng đồng chạy bộ sinh viên.",
      createdAt: "2026-11-08T08:00:00.000Z"
    },
    {
      id: 4,
      name: "Ứng dụng FluentGo",
      brand: "FluentGo",
      industry: "EdTech",
      icon: "🎧",
      color: "violet",
      segmentId: 1,
      budget: 180000000,
      status: "completed",
      isPublic: true,
      createdBy: 4,
      summary:
        "Ứng dụng học tiếng Anh giao tiếp qua hội thoại thực tế, lộ trình cá nhân hóa, chiến dịch ra mắt nhắm tới sinh viên và các câu lạc bộ tiếng Anh.",
      createdAt: "2026-10-12T08:00:00.000Z"
    },
    {
      id: 5,
      name: "Mỹ phẩm Mộc An",
      brand: "Mộc An",
      industry: "Làm đẹp",
      icon: "🌸",
      color: "rose",
      segmentId: 4,
      budget: 120000000,
      status: "completed",
      isPublic: true,
      createdBy: 4,
      summary:
        "Bộ dưỡng da thuần chay từ nguyên liệu Việt (nghệ, rau má, hoa hồng), bao bì thủy tinh tái chế, xây dựng niềm tin qua livestream và chia sẻ của khách hàng thật.",
      createdAt: "2026-10-20T08:00:00.000Z"
    },
    {
      id: 6,
      name: "Gạo thơm Hương Việt",
      brand: "Hương Việt",
      industry: "FMCG",
      icon: "🌾",
      color: "orange",
      segmentId: 4,
      budget: 150000000,
      status: "completed",
      isPublic: true,
      createdBy: 4,
      summary:
        "Gạo ST25 và gạo lứt hữu cơ có mã truy xuất nguồn gốc, kể câu chuyện nông dân Việt qua bao bì, chinh phục các gia đình trẻ qua kênh online và trạm gạo tự động.",
      createdAt: "2026-10-25T08:00:00.000Z"
    },
    {
      id: 7,
      name: "Sổ tay học tập Nota",
      brand: "Nota Studio",
      industry: "Giáo dục",
      icon: "📒",
      color: "sky",
      segmentId: 1,
      budget: 20000000,
      status: "draft",
      isPublic: false,
      createdBy: 1,
      summary:
        "Sổ tay học tập bìa cứng kèm sticker và lịch học tuần dành cho sinh viên — chiến dịch đang được xây dựng theo từng nhánh 4P.",
      createdAt: "2026-12-16T08:00:00.000Z"
    },
    {
      id: 8,
      name: "Thức ăn hạt Mr. Mèo",
      brand: "Mr. Mèo",
      industry: "Chăm sóc thú cưng",
      icon: "🐱",
      color: "rose",
      segmentId: 3,
      budget: 90000000,
      status: "running",
      isPublic: true,
      createdBy: 4,
      summary:
        "Thức ăn hạt cao cấp cho mèo nuôi chung cư: công thức nhiều đạm, ít ngũ cốc, giao định kỳ hàng tháng kèm hộp vận chuyển tái chế — nhắm người trẻ nuôi thú cưng.",
      createdAt: "2026-12-10T08:00:00.000Z"
    },
    {
      id: 9,
      name: "Cơm healthy GreenBox",
      brand: "GreenBox",
      industry: "F&B",
      icon: "🥗",
      color: "emerald",
      segmentId: 3,
      budget: 120000000,
      status: "running",
      isPublic: true,
      createdBy: 4,
      summary:
        "Suất ăn healthy giao văn phòng: thực đơn 4 tuần xoay vòng, calo công khai từng món, đặt theo gói tuần — giải bài 'ăn gì buổi trưa' của dân công sở.",
      createdAt: "2026-12-12T08:00:00.000Z"
    },
    {
      id: 10,
      name: "Ví điện tử PayGo",
      brand: "PayGo",
      industry: "Tài chính số",
      icon: "💳",
      color: "sky",
      segmentId: 2,
      budget: 300000000,
      status: "planning",
      isPublic: true,
      createdBy: 4,
      summary:
        "Ví điện tử cho Gen Z: hoàn tiền tự động khi nạp game, chia tiền nhóm bạn, giao diện meme hóa — kế hoạch tung thị trường qua đại sứ sinh viên.",
      createdAt: "2026-12-18T08:00:00.000Z"
    }
  ],

  mktMixes: [
    {
      id: 1,
      campaignId: 1,
      product:
        "Cà phê hạt Arabica – Robusta rang xay nguyên chất, đóng gói túi giấy kraft 250g và 500g, có lựa chọn hạt xay sẵn theo phong cách pha (phin, máy, cold brew).",
      price:
        "Giá lẻ 85.000đ/250g và 160.000đ/500g; combo 2 túi 250g 150.000đ; sinh viên giảm 10% khi đưa thẻ sinh viên.",
      place:
        "Cửa hàng tại khuôn viên trường, kênh online (website, Shopee, Facebook/Zalo) và phối hợp với 3 quán cà phê trong khu vực.",
      promotion:
        "Chiến dịch “Một ly tỉnh táo”: tặng voucher cho lần mua đầu, review trên fanpage nhận quà, quảng cáo nhắm mục tiêu sinh viên trên Facebook và TikTok."
    },
    {
      id: 2,
      campaignId: 2,
      product:
        "Trà sữa tươi ủ lạnh vị trà lài, trà xanh matcha và trà đào; topping trân châu giòn, thạch trái cây; ly giấy thân thiện với môi trường.",
      price:
        "35.000đ – 55.000đ/ly; combo 2 ly 90.000đ; thẻ tích điểm mua 5 ly tặng 1 ly.",
      place:
        "Chuỗi 2 cửa hàng gần trường đại học, đặt qua GrabFood/ShopeeFood, fanpage nhận đơn theo nhóm.",
      promotion:
        "Minigame “Đoán vị trà” trên TikTok, mã giảm 20% cho đơn đầu qua ứng dụng, hợp tác KOL học sinh – sinh viên địa phương."
    },
    {
      id: 3,
      campaignId: 3,
      product:
        "Giày chạy bộ đệm êm siêu nhẹ (210g), lưới dệt thoáng khí, đế EVA đàn hồi, tặng kèm bộ tất chống trượt.",
      price:
        "1.290.000đ/đôi; ưu đãi ra mắt 999.000đ cho 100 đơn đầu tiên; hỗ trợ trả góp 0%.",
      place:
        "Bán online trên website và sàn thương mại điện tử, phòng thử giày tại 2 cửa hàng, chạy thử miễn phí tại công viên cuối tuần.",
      promotion:
        "Thử thách “Chạy 30 ngày đổi dáng”, tài trợ giải chạy sinh viên, video đánh giá của reviewer chạy bộ trên YouTube và TikTok."
    },
    {
      id: 4,
      campaignId: 4,
      product:
        "Ứng dụng học tiếng Anh giao tiếp qua các tình huống thực tế, lộ trình cá nhân hóa và luyện nói phản xạ cùng gia sư ảo.",
      price:
        "Miễn phí 7 ngày dùng thử; gói tháng 99.000đ, gói năm 799.000đ, ưu đãi nhóm cho câu lạc bộ.",
      place:
        "Phát hành trên App Store, Google Play và web; hợp tác với trung tâm ngoại ngữ và CLB tiếng Anh các trường.",
      promotion:
        "Cuộc thi “30 ngày nói tiếng Anh” trên TikTok, mã giới thiệu tặng 1 tháng Premium cho cả hai người, email marketing theo lộ trình học."
    },
    {
      id: 5,
      campaignId: 5,
      product:
        "Bộ dưỡng da thuần chay: xà phòng nghệ – rau má, serum hoa hồng, kem dưỡng ẩm bơ hạt mỡ, bao bì thủy tinh tái chế.",
      price:
        "Xà phòng 65.000đ, serum 185.000đ, kem dưỡng 165.000đ; set đủ bộ 380.000đ.",
      place:
        "Cửa hàng online, các phiên livestream trên Facebook/TikTok Shop và đại lý mỹ phẩm thiên nhiên địa phương.",
      promotion:
        "Livestream “Làn da thuần chay” mỗi tuần, trải nghiệm mẫu thử cho thành viên và chia sẻ câu chuyện làm nên thương hiệu trên fanpage."
    },
    {
      id: 6,
      campaignId: 6,
      product:
        "Gạo thơm ST25, nếp cẩm và gạo lứt hữu cơ đóng túi 5kg có mã truy xuất nguồn gốc.",
      price:
        "Gạo ST25 160.000đ/5kg, gạo lứt 130.000đ/5kg; mua 2 túi giảm 10%, miễn phí giao hàng nội thành.",
      place:
        "Kênh online, siêu thị mini, đại lý thực phẩm sạch và trạm gạo tự động tại các chung cư.",
      promotion:
        "Chiến dịch “Bữa cơm nhà Việt”: kể câu chuyện nông dân trên bao bì, mã giảm giá cho lần mua đầu, quảng cáo trên các hội nhóm gia đình."
    },
    {
      id: 7,
      campaignId: 7,
      product:
        "Sổ tay học tập bìa cứng 200 trang giấy kraft, kèm sticker đánh dấu và lịch học tuần.",
      price: "79.000đ/cuốn; combo 2 cuốn 140.000đ.",
      place:
        "Bán tại quầy văn phòng phẩm ký túc xá, fanpage nhận đơn theo lớp và gian hàng Shopee dịp đầu học kỳ.",
      promotion:
        "Chiến dịch “Đi kèm deadline”: ảnh check-in góc học tập nhận ưu đãi, tặng bookmark khi review, combo đầu năm học cho tân sinh viên."
    },
    {
      id: 8,
      campaignId: 8,
      product:
        "Thức ăn hạt cho mèo công thức nhiều đạm (gà, cá hồi), ít ngũ cốc, bổ sung taurine và omega-3; đóng túi 2kg/5kg có khóa zip.",
      price:
        "245.000đ/túi 2kg; gói giao định kỳ hàng tháng giảm 15%, miễn phí ship từ 400.000đ.",
      place:
        "Website đăng ký gói định kỳ, Shopee/TikTok Shop, phòng khám thú y và cửa hàng pet shop nội khu chung cư.",
      promotion:
        "Chuỗi video “Bữa ăn của boss” trên TikTok, hộp dùng thử 500g giá 1k cho khách mới, tặngSetName bát ăn cho gói định kỳ 6 tháng."
    },
    {
      id: 9,
      campaignId: 9,
      product:
        "Suất ăn healthy cân đối đạm – bột đường chậm – rau, calo công khai 450–600 kcal mỗi món, thực đơn 4 tuần xoay vòng, hộp giấy tái chế.",
      price:
        "55.000đ–75.000đ/suất lẻ; gói tuần 5 bữa 265.000đ, gói tháng 990.000đ kèm tư vấn dinh dưỡng.",
      place:
        "Đặt qua website/ứng dụng, giao giờ trưa tại tòa nhà văn phòng quận Cầu Giấy và Thanh Xuân, điểm nhận tập trung tại công ty đối tác.",
      promotion:
        "Chiến dịch “Trưa nhẹ người”: dùng thử bữa đầu 9.000đ, mã giới thiệu giảm 30.000đ cho cả hai, KOL dân văn phòng review calo thực tế."
    },
    {
      id: 10,
      campaignId: 10,
      product:
        "Ví điện tử nạp – chuyển – thanh toán nhanh, hoàn tiền tự động khi nạp game, tính năng chia tiền nhóm và giao diện tùy biến theo meme.",
      price:
        "Miễn phí giao dịch cơ bản; phí rút nhanh 0,5%; gói PayGo+ 19.000đ/tháng tăng hoàn tiền lên 5%.",
      place:
        "Tải trên App Store/Google Play, liên kết quầy tạp hóa chuỗi sinh viên, điểm QR tại căng-tin và ký túc xá.",
      promotion:
        "Đại sứ sinh viên từng trường, mini-game “Săn ví phát lộc” đầu học kỳ, quà giới thiệu 50.000đ cho cả hai, tài trợ giải bóng đá sinh viên."
    }
  ],

  journeys: [
    { id: 1, campaignId: 1, stage: "Nhận biết", touchpoint: "Fanpage Facebook & TikTok Ecom Coffee", emotion: "Tò mò", marketingTask: "Đăng video rang cà phê và câu chuyện hạt cà phê Việt.", order: 1 },
    { id: 2, campaignId: 1, stage: "Cân nhắc", touchpoint: "Website và bài review trong group sinh viên", emotion: "Phân vân", marketingTask: "Cung cấp bảng so sánh hạt Arabica – Robusta và ưu đãi dùng thử.", order: 2 },
    { id: 3, campaignId: 1, stage: "Mua", touchpoint: "Gian hàng trong khuôn viên trường & Shopee", emotion: "Hào hứng", marketingTask: "Ưu đãi sinh viên 10%, tư vấn chọn hạt xay tại quầy.", order: 3 },
    { id: 4, campaignId: 1, stage: "Dùng", touchpoint: "Bao bì có hướng dẫn pha phin/máy", emotion: "Hài lòng", marketingTask: "Gửi tin nhắn hướng dẫn pha kèm video ngắn sau khi mua.", order: 4 },
    { id: 5, campaignId: 1, stage: "Trung thành", touchpoint: "Nhóm Zalo “Cộng đồng yêu cà phê Ecom”", emotion: "Trung thành", marketingTask: "Thẻ tích điểm, thông báo hạt mới và mời workshop pha chế.", order: 5 },

    { id: 6, campaignId: 2, stage: "Nhận biết", touchpoint: "Video TikTok “Trà lài ủ lạnh”", emotion: "Tò mò", marketingTask: "Hợp tác KOL học đường review đồ uống mùa hè.", order: 1 },
    { id: 7, campaignId: 2, stage: "Cân nhắc", touchpoint: "Fanpage và menu online", emotion: "Hào hứng", marketingTask: "Bảng vị trà dễ chọn và combo 2 ly tiết kiệm.", order: 2 },
    { id: 8, campaignId: 2, stage: "Mua", touchpoint: "Cửa hàng gần trường & ứng dụng giao hàng", emotion: "Phân vân", marketingTask: "Đặt nhóm trước 15 phút, mã giảm 20% cho đơn đầu.", order: 3 },
    { id: 9, campaignId: 2, stage: "Dùng", touchpoint: "Ly giấy có mã QR tích điểm", emotion: "Hài lòng", marketingTask: "Hướng dẫn tích điểm và giới thiệu bạn bè nhận thêm topping.", order: 4 },
    { id: 10, campaignId: 2, stage: "Trung thành", touchpoint: "Nhóm Zalo nhận ưu đãi thành viên", emotion: "Trung thành", marketingTask: "Mua 5 tặng 1, mời thử vị trà mới sớm hơn.", order: 5 },

    { id: 11, campaignId: 3, stage: "Nhận biết", touchpoint: "TikTok và giải chạy sinh viên", emotion: "Hào hứng", marketingTask: "Tài trợ giải chạy và video thử thách “Chạy 30 ngày đổi dáng”.", order: 1 },
    { id: 12, campaignId: 3, stage: "Cân nhắc", touchpoint: "Website so sánh đệm giày & review", emotion: "Phân vân", marketingTask: "Tổ chức buổi chạy thử miễn phí tại công viên cuối tuần.", order: 2 },
    { id: 13, campaignId: 3, stage: "Mua", touchpoint: "Website, sàn TMĐT và phòng thử giày", emotion: "Hào hứng", marketingTask: "Ưu đãi 100 đơn đầu và trả góp 0%.", order: 3 },
    { id: 14, campaignId: 3, stage: "Dùng", touchpoint: "Hộp giày kèm tất & lịch chạy", emotion: "Hài lòng", marketingTask: "Hướng dẫn bảo quản, mời vào cộng đồng Strava VeloRun.", order: 4 },
    { id: 15, campaignId: 3, stage: "Trung thành", touchpoint: "CLB chạy VeloRun hàng tuần", emotion: "Trung thành", marketingTask: "Thử thách nâng cấp giày, quà cho thành viên chạy đủ 100km.", order: 5 },

    { id: 16, campaignId: 4, stage: "Nhận biết", touchpoint: "Quảng cáo TikTok “30 ngày nói tiếng Anh”", emotion: "Tò mò", marketingTask: "Tổ chức cuộc thi thử thách nói tiếng Anh 30 ngày.", order: 1 },
    { id: 17, campaignId: 4, stage: "Cân nhắc", touchpoint: "App Store/Google Play và lớp học thử", emotion: "Phân vân", marketingTask: "Dùng thử 7 ngày Premium, mã giới thiệu tặng 1 tháng.", order: 2 },
    { id: 18, campaignId: 4, stage: "Mua", touchpoint: "Trang thanh toán trong ứng dụng", emotion: "Hào hứng", marketingTask: "Gói năm 799.000đ, ưu đãi nhóm cho câu lạc bộ.", order: 3 },
    { id: 19, campaignId: 4, stage: "Dùng", touchpoint: "Thông báo nhắc học hằng ngày", emotion: "Hài lòng", marketingTask: "Lộ trình cá nhân hóa và thử thách mỗi tuần.", order: 4 },
    { id: 20, campaignId: 4, stage: "Trung thành", touchpoint: "Cộng đồng học viên trên Discord/Facebook", emotion: "Trung thành", marketingTask: "Kèm cặp gia hạn gói và mời bạn bè nhận quà.", order: 5 },

    { id: 21, campaignId: 5, stage: "Nhận biết", touchpoint: "Livestream “Làn da thuần chay”", emotion: "Tò mò", marketingTask: "Livestream mỗi tuần, kể câu chuyện nguyên liệu Việt.", order: 1 },
    { id: 22, campaignId: 5, stage: "Cân nhắc", touchpoint: "Fanpage và nhóm review mỹ phẩm", emotion: "Phân vân", marketingTask: "Gửi mẫu thử và chia sẻ câu chuyện khách hàng thật.", order: 2 },
    { id: 23, campaignId: 5, stage: "Mua", touchpoint: "TikTok Shop & cửa hàng online", emotion: "Hào hứng", marketingTask: "Set đủ bộ 380.000đ, miễn phí giao hàng đơn đầu.", order: 3 },
    { id: 24, campaignId: 5, stage: "Dùng", touchpoint: "Thẻ hướng dẫn quy trình 3 bước", emotion: "Hài lòng", marketingTask: "Hướng dẫn sử dụng kèm mã QR và chăm sóc trực tuyến.", order: 4 },
    { id: 25, campaignId: 5, stage: "Trung thành", touchpoint: "Nhóm thành viên Mộc An", emotion: "Trung thành", marketingTask: "Ưu đãi thành viên, ưu tiên trải nghiệm sản phẩm mới.", order: 5 },

    { id: 26, campaignId: 6, stage: "Nhận biết", touchpoint: "Quảng cáo trên hội nhóm gia đình", emotion: "Tò mò", marketingTask: "Chia sẻ câu chuyện nông dân trồng lúa ST25.", order: 1 },
    { id: 27, campaignId: 6, stage: "Cân nhắc", touchpoint: "Siêu thị mini & trang shop online", emotion: "Phân vân", marketingTask: "Cho thử gạo nấu sẵn tại quầy, giới thiệu mã truy xuất nguồn gốc.", order: 2 },
    { id: 28, campaignId: 6, stage: "Mua", touchpoint: "Kênh online, siêu thị, trạm gạo tự động", emotion: "Hào hứng", marketingTask: "Mua 2 túi giảm 10%, giao miễn phí nội thành.", order: 3 },
    { id: 29, campaignId: 6, stage: "Dùng", touchpoint: "Túi gạo 5kg có mã QR truy xuất", emotion: "Hài lòng", marketingTask: "Gợi ý thực đơn cơm nhà qua email và Zalo OA.", order: 4 },
    { id: 30, campaignId: 6, stage: "Trung thành", touchpoint: "Chương trình khách hàng thân thiết Hương Việt", emotion: "Trung thành", marketingTask: "Mã giảm giá định kỳ, mời tham quan cánh đồng.", order: 5 },

    { id: 31, campaignId: 7, stage: "Nhận biết", touchpoint: "Fanpage CLB học tập của trường", emotion: "Tò mò", marketingTask: "Bài giới thiệu sổ tay Nota mùa tựu trường.", order: 1 },
    { id: 32, campaignId: 7, stage: "Cân nhắc", touchpoint: "Gian hàng thử sổ tại thư viện trường", emotion: "Phân vân", marketingTask: "Cho viết thử giấy, phát voucher 10% tại chỗ.", order: 2 },
    { id: 33, campaignId: 7, stage: "Mua", touchpoint: "Fanpage và Shopee dịp đầu học kỳ", emotion: "Hào hứng", marketingTask: "Combo đầu năm kèm sticker, freeship đơn từ 2 cuốn.", order: 3 },
    { id: 34, campaignId: 7, stage: "Dùng", touchpoint: "Lịch học tuần và trang mục tiêu trong sổ", emotion: "Hài lòng", marketingTask: "Gợi ý ghi chép theo phương pháp pomodoro qua email.", order: 4 },
    { id: 35, campaignId: 7, stage: "Trung thành", touchpoint: "Nhóm “Nghiện ghi chép Nota”", emotion: "Trung thành", marketingTask: "Ưu đãi đặt trước bộ sổ mới, bình chọn mẫu sticker cộng đồng.", order: 5 },

    { id: 36, campaignId: 8, stage: "Nhận biết", touchpoint: "Video TikTok “Bữa ăn của boss”", emotion: "Tò mò", marketingTask: "Hợp tác pet-flipper review độ ngon của mèo thật.", order: 1 },
    { id: 37, campaignId: 8, stage: "Cân nhắc", touchpoint: "Bài phân tích thành phần trên fanpage", emotion: "Phân vân", marketingTask: "Bảng so sánh đạm/ngũ cốc với thức ăn phổ thông, hỏi đáp bác sĩ thú y.", order: 2 },
    { id: 38, campaignId: 8, stage: "Mua", touchpoint: "Website đăng ký gói định kỳ", emotion: "Hào hứng", marketingTask: "Hộp dùng thử 500g giá 1k, hủy gói bất kỳ lúc nào.", order: 3 },
    { id: 39, campaignId: 8, stage: "Dùng", touchpoint: "Hộp giao kèm lịch ăn và phiếu cân nặng", emotion: "Hài lòng", marketingTask: "Nhắc lịch giao đúng ngày, gợi ý điều chỉnh khẩu phần.", order: 4 },
    { id: 40, campaignId: 8, stage: "Trung thành", touchpoint: "Cộng đồng “Sen nuôi boss Mr. Mèo”", emotion: "Trung thành", marketingTask: "Tích điểm đổi bát ăn, ưu tiên vị hạt mới, hội offline hàng quý.", order: 5 },

    { id: 41, campaignId: 9, stage: "Nhận biết", touchpoint: "Quảng cáo giờ trưa trên Facebook/Zalo dân văn phòng", emotion: "Tò mò", marketingTask: "Thông điệp “Trưa nhẹ người, chiều nhẹ đầu” kèm ảnh suất ăn thật.", order: 1 },
    { id: 42, campaignId: 9, stage: "Cân nhắc", touchpoint: "Website hiển thị calo và thực đơn 4 tuần", emotion: "Phân vân", marketingTask: "Bảng dinh dưỡng minh bạch, review khách cũ theo tòa nhà.", order: 2 },
    { id: 43, campaignId: 9, stage: "Mua", touchpoint: "Ứng dụng đặt gói tuần", emotion: "Hào hứng", marketingTask: "Bữa đầu 9.000đ, giao đúng giờ nghỉ trưa tại sảnh tòa nhà.", order: 3 },
    { id: 44, campaignId: 9, stage: "Dùng", touchpoint: "Hộp giấy kèm thẻ calo và QR góp ý", emotion: "Hài lòng", marketingTask: "Gửi thực đơn tuần sau trước thứ Bảy, đổi món theo góp ý.", order: 4 },
    { id: 45, campaignId: 9, stage: "Trung thành", touchpoint: "Gói tháng + câu lạc bộ “Ăn sạch 21 ngày”", emotion: "Trung thành", marketingTask: "Thưởng giới thiệu đồng nghiệp, thử menu theo mùa cho hội viên.", order: 5 },

    { id: 46, campaignId: 10, stage: "Nhận biết", touchpoint: "Đại sứ sinh viên và meme trên TikTok", emotion: "Tò mò", marketingTask: "Chuỗi meme “Ví của Gen Z” kèm mã tải sớm.", order: 1 },
    { id: 47, campaignId: 10, stage: "Cân nhắc", touchpoint: "Trang so sánh phí và hoàn tiền với ví khác", emotion: "Phân vân", marketingTask: "Bảng minh bạch phí, demo tính năng chia tiền nhóm 30 giây.", order: 2 },
    { id: 48, campaignId: 10, stage: "Mua", touchpoint: "QR PayGo tại căng-tin và ký túc xá", emotion: "Hào hứng", marketingTask: "Nạp lần đầu hoàn 50%, quà giới thiệu 50.000đ cho cả hai.", order: 3 },
    { id: 49, campaignId: 10, stage: "Dùng", touchpoint: "Thông báo hoàn tiền tức thì sau giao dịch", emotion: "Hài lòng", marketingTask: "Gửi “báo cáo chi tiêu tuần” vui, gợi ý hạn mức chi thông minh.", order: 4 },
    { id: 50, campaignId: 10, stage: "Trung thành", touchpoint: "Hạng thành viên PayGo+ và giải bóng đá sinh viên", emotion: "Trung thành", marketingTask: "Tăng hoàn tiền theo hạng, vé VIP sự kiện cho người dùng thân thiết.", order: 5 }
  ],

  exercises: [
    {
      id: 1,
      topicId: 1,
      campaignId: 1,
      title: "Phân tích 4P chiến dịch Cà phê sạch Ecom",
      prompt:
        "Đọc phần mô tả chiến dịch Cà phê sạch Ecom và phân tích từng nhánh 4P (Sản phẩm, Giá, Phân phối, Truyền thông). Mỗi nhánh cần nêu rõ quyết định marketing và lý do phù hợp với phân khúc mục tiêu.",
      dueDate: "2026-12-08T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-11-24T08:00:00.000Z",
      questions: questionsFor("Ecom Coffee")
    },
    {
      id: 2,
      topicId: 2,
      campaignId: 2,
      title: "Phân tích 4P chiến dịch Trà sữa Nhà Lá",
      prompt:
        "Phân tích 4 nhánh P của chiến dịch Trà sữa Nhà Lá và chỉ ra cách phối thức marketing gắn với phân khúc Gen Z sống ảo.",
      dueDate: "2026-12-15T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-01T08:00:00.000Z",
      questions: questionsFor("Nhà Lá Tea")
    },
    {
      id: 3,
      topicId: 3,
      campaignId: 3,
      title: "Phân tích 4P chiến dịch Giày chạy VeloRun",
      prompt:
        "Phân tích từng nhánh 4P trong chiến dịch Giày chạy VeloRun. Lưu ý làm rõ cách nhánh Truyền thông hỗ trợ cộng đồng chạy bộ sinh viên.",
      dueDate: "2026-12-22T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-08T08:00:00.000Z",
      questions: questionsFor("VeloRun")
    },
    {
      id: 4,
      topicId: 4,
      campaignId: 5,
      title: "Phân tích 4P chiến dịch Mỹ phẩm Mộc An",
      prompt:
        "Phân tích 4P của chiến dịch Mỹ phẩm Mộc An và liên hệ với từng giai đoạn trong hành trình khách hàng (Nhận biết → Trung thành).",
      dueDate: "2026-12-29T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-15T08:00:00.000Z",
      questions: questionsFor("Mộc An")
    },
    {
      id: 5,
      topicId: 5,
      campaignId: 6,
      title: "Phân tích 4P chiến dịch Gạo thơm Hương Việt",
      prompt:
        "Phân tích 4 nhánh P của chiến dịch Gạo thơm Hương Việt, đặc biệt chú ý cách thương hiệu xây dựng niềm tin với phân khúc gia đình.",
      dueDate: "2027-01-05T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-20T08:00:00.000Z",
      questions: questionsFor("Hương Việt")
    },
    {
      id: 6,
      topicId: 3,
      campaignId: 4,
      title: "Phân tích 4P chiến dịch Ứng dụng FluentGo",
      prompt:
        "Phân tích 4 nhánh 4P của ứng dụng học tiếng Anh FluentGo. Hãy làm rõ mô hình freemium ảnh hưởng thế nào đến nhánh Giá và cách duy trì người dùng sau tải về.",
      dueDate: "2027-01-12T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("FluentGo")
    },
    {
      id: 7,
      topicId: 3,
      campaignId: 7,
      title: "Phân tích 4P chiến dịch Sổ tay học tập Nota",
      prompt:
        "Phân tích 4P của sổ tay học tập Nota và đề xuất một quyết định 4P điều chỉnh nếu Nota muốn mở rộng sang khách hàng nhân viên văn phòng.",
      dueDate: "2027-01-15T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("Nota")
    },
    {
      id: 8,
      topicId: 3,
      campaignId: 1,
      title: "So sánh phối thức 4P: Cà phê Ecom vs Trà sữa Nhà Lá",
      prompt:
        "Lập bảng so sánh từng nhánh 4P của hai chiến dịch Cà phê sạch Ecom và Trà sữa Nhà Lá. Chỉ ra vì sao hai thương hiệu cùng nhắm giới trẻ lại chọn phối thức rất khác nhau.",
      dueDate: "2027-01-18T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("Ecom Coffee")
    },
    {
      id: 9,
      topicId: 2,
      campaignId: 3,
      title: "Đề xuất phân khúc và định vị cho Giày chạy VeloRun",
      prompt:
        "Dựa trên bản đồ phân khúc của MarCompass, đề xuất phân khúc phụ (niche) tiềm năng nhất cho VeloRun và viết statement định vị cho phân khúc đó kèm lý do chọn.",
      dueDate: "2027-01-22T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("VeloRun")
    },
    {
      id: 10,
      topicId: 4,
      campaignId: 5,
      title: "Bản đồ hành trình khách hàng cho Mỹ phẩm Mộc An",
      prompt:
        "Vẽ lại (mô tả bằng lời) hành trình 5 giai đoạn Nhận biết → Trung thành của khách hàng mục tiêu Mộc An. Mỗi giai đoạn nêu 1 điểm chạm, 1 cảm xúc chính và 1 nhiệm vụ marketing.",
      dueDate: "2027-01-26T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("Mộc An")
    },
    {
      id: 11,
      topicId: 5,
      campaignId: 6,
      title: "Lập kế hoạch truyền thông tích hợp (IMC) cho Gạo Hương Việt",
      prompt:
        "Đề xuất một chiến dịch IMC 4 tuần cho Gạo thơm Hương Việt với ngân sách giả định 50 triệu đồng: thông điệp chủ đạo, 3 kênh chính, hoạt động từng tuần và cách đo lường.",
      dueDate: "2027-01-30T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("Hương Việt")
    },
    {
      id: 12,
      topicId: 1,
      campaignId: 2,
      title: "Vì sao khách chọn Trà sữa Nhà Lá? Phân tích nhu cầu – giá trị",
      prompt:
        "Với kiến thức chương 1 (nhu cầu, giá trị, trao đổi), phân tích vì sao sinh viên chọn Nhà Lá thay vì nước giải khát đóng chai. Nêu 3 lợi ích cốt lõi và 1 rủi ro cảm nhận cần hóa giải.",
      dueDate: "2027-02-03T17:00:00.000Z",
      maxScore: 10,
      status: "open",
      createdAt: "2026-12-22T08:00:00.000Z",
      questions: questionsFor("Nhà Lá Tea")
    }
  ],

  submissions: [
    {
      id: 1,
      exerciseId: 1,
      studentId: 1,
      answers: {
        product:
          "Ecom bán cà phê hạt rang xay nguyên chất với hai quy cách 250g và 500g, bao bì giấy kraft, có xay sẵn theo phong cách pha. Sản phẩm nhấn mạnh nguồn gốc hạt Việt và sự tiện lợi cho sinh viên tự pha tại nhà.",
        price:
          "Giá 85.000đ/250g và 160.000đ/500g, combo 2 túi 250g 150.000đ, sinh viên giảm 10%. Đây là mức giá dễ tiếp cận với sinh viên, combo và ưu đãi giúp tăng giá trị đơn hàng.",
        place:
          "Cửa hàng trong khuôn viên trường giúp sinh viên tiếp cận trực tiếp, kết hợp kênh online (website, Shopee, Facebook/Zalo) và 3 quán cà phê trong khu vực để phủ rộng điểm bán.",
        promotion:
          "Chiến dịch “Một ly tỉnh táo” dùng voucher lần mua đầu, quà khi review fanpage và quảng cáo nhắm mục tiêu sinh viên trên Facebook/TikTok — đúng kênh khách hàng mục tiêu hay dùng."
      },
      submittedAt: "2026-12-04T09:20:00.000Z",
      status: "graded",
      score: 8.5,
      pScores: { product: 9, price: 8, place: 8.5, promotion: 8.5 },
      feedback:
        "Phân tích tốt nhánh Sản phẩm, dẫn chứng cụ thể từ mô tả chiến dịch. Nhánh Giá cần làm rõ hơn cơ sở định giá và mức ưu đãi dành cho sinh viên; nhánh Phân phối nên tách bạch vai trò của kênh online với cửa hàng trong trường.",
      gradedAt: "2026-12-06T10:00:00.000Z",
      gradedBy: 4
    },
    {
      id: 2,
      exerciseId: 2,
      studentId: 1,
      answers: {
        product:
          "Nhà Lá bán trà sữa tươi ủ lạnh các vị trà lài, matcha, trà đào kèm topping và ly giấy thân thiện môi trường. Sản phẩm vừa ngon miệng vừa có câu chuyện sống xanh để Gen Z chia sẻ.",
        price:
          "Giá 35.000–55.000đ/ly, combo 2 ly 90.000đ, thẻ tích điểm mua 5 tặng 1. Giá phù hợp với túi tiền học sinh, sinh viên và khuyến khích mua nhóm.",
        place:
          "Hai cửa hàng gần trường đại học, đặt qua GrabFood/ShopeeFood và fanpage nhận đơn theo nhóm — thuận tiện cho đơn hàng giờ trưa.",
        promotion:
          "Minigame đoán vị trà trên TikTok, mã giảm 20% đơn đầu và hợp tác KOL học đường để tăng độ nhận biết trong giới trẻ."
      },
      submittedAt: "2026-12-12T14:05:00.000Z",
      status: "graded",
      score: 7,
      pScores: { product: 7.5, price: 7, place: 7, promotion: 6.5 },
      feedback:
        "Nắm được ý chính nhưng nhánh Truyền thông còn chung chung, cần nêu rõ thông điệp truyền tải và vai trò của từng kênh cụ thể.",
      gradedAt: "2026-12-14T08:30:00.000Z",
      gradedBy: 4
    },
    {
      id: 3,
      exerciseId: 3,
      studentId: 1,
      answers: {
        product:
          "VeloRun cung cấp giày chạy bộ siêu nhẹ 210g, lưới dệt thoáng khí, đế EVA đàn hồi và tặng kèm tất chống trượt. Sản phẩm nhắm tới người mới tập chạy cần sự thoải mái, tránh chấn thương.",
        price:
          "Giá 1.290.000đ/đôi, ưu đãi 999.000đ cho 100 đơn đầu và trả góp 0%. Mức giá tầm trung giúp người tập chạy phong trào dễ tiếp cận.",
        place:
          "Bán online trên website và sàn thương mại điện tử, kết hợp phòng thử giày tại cửa hàng và hoạt động chạy thử miễn phí ở công viên cuối tuần.",
        promotion:
          "Thử thách “Chạy 30 ngày đổi dáng”, tài trợ giải chạy sinh viên và video review của reviewer chạy bộ giúp xây dựng niềm tin và tạo cộng đồng."
      },
      submittedAt: "2026-12-18T21:10:00.000Z",
      status: "pending",
      score: null,
      pScores: null,
      feedback: null,
      gradedAt: null,
      gradedBy: null
    },
    {
      id: 4,
      exerciseId: 5,
      studentId: 1,
      answers: {
        product:
          "Hương Việt bán gạo ST25, nếp cẩm và gạo lứt hữu cơ đóng túi 5kg có mã truy xuất nguồn gốc. Bao bì kể câu chuyện nông dân Việt tạo cảm giác an tâm cho gia đình.",
        price:
          "Gạo ST25 160.000đ/5kg, gạo lứt 130.000đ/5kg, mua 2 túi giảm 10% và miễn phí giao hàng nội thành.",
        place:
          "Phân phối qua kênh online, siêu thị mini, đại lý thực phẩm sạch và trạm gạo tự động tại chung cư.",
        promotion:
          "Chiến dịch “Bữa cơm nhà Việt” quảng cáo trên hội nhóm gia đình và gửi mã giảm giá cho lần mua đầu."
      },
      submittedAt: "2026-12-21T10:30:00.000Z",
      status: "rejected",
      score: null,
      pScores: null,
      feedback:
        "Bài làm còn thiếu dẫn chứng ở nhánh Phân phối và chưa liên hệ với phân khúc mục tiêu (Mẹ nội trợ hiện đại). Hãy bổ sung vai trò của từng kênh và nộp lại.",
      gradedAt: null,
      gradedBy: null
    },
    {
      id: 5,
      exerciseId: 1,
      studentId: 2,
      answers: {
        product:
          "Ecom cung cấp cà phê hạt rang xay đóng túi giấy kraft 250g/500g, xay sẵn theo phong cách pha. Sản phẩm phù hợp sinh viên thích tự pha cà phê tại phòng trọ.",
        price:
          "Giá 85.000đ/250g, 160.000đ/500g, combo 2 túi 250g 150.000đ, sinh viên giảm 10%. Chính sách giá linh hoạt theo quy cách và đối tượng.",
        place:
          "Cửa hàng trong trường, website, Shopee, Facebook/Zalo và hợp tác quán cà phê trong khu vực tạo mạng lưới điểm bán đa dạng.",
        promotion:
          "Voucher lần mua đầu, quà khi review fanpage, quảng cáo nhắm mục tiêu trên Facebook/TikTok với thông điệp “Một ly tỉnh táo”."
      },
      submittedAt: "2026-12-04T15:00:00.000Z",
      status: "graded",
      score: 9,
      pScores: { product: 9, price: 9, place: 9, promotion: 9 },
      feedback: "Phân tích đầy đủ, lập luận chặt chẽ, liên hệ tốt với phân khúc sinh viên.",
      gradedAt: "2026-12-06T10:10:00.000Z",
      gradedBy: 4
    }
  ]
};

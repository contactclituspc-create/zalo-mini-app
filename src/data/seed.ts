import type {
  CafeTable,
  LoyaltyEvent,
  MenuItem,
  NotificationItem,
  RbacRow,
  StaffAlert,
  TransactionRecord,
  VoucherRule,
  ZnsLogItem,
} from '@/src/types/app';

export const STITCH_IMAGES = {
  heroCoffeeBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrAxY-npD0lQ7KwPmf_UXUY_q7f3fqdWhQ_AFtlke_HOWEnHlk2HeIhQBZT8roVPnXGB-wMR1UN6R2iiAf_lOeoy4aB2-Rvp9MNBuKel9HGjUFHHSvrXlx8DcyH9J0OD3gonNToyoS_6DdkT6_eHGBwvP1tO0F3ehalj7nJzLhLGPf03D-h2tVmzmBQRsq95svFKkoLj94ZhFp9i4xRibF115djTdUQGgAZZHlFmKUCeFV-0SIgmJzmK6Zot',
  vipGiftBanner:
    'https://lh3.googleusercontent.com/aida/ALJJyrAFqa9sVJ5uajRlexgw3RuI9zEcwRqMzHrrF9rX2GPu0Vc3WaiCERyVbxCcd-J6fFiC-HqE9LbfURF1q3X02HVB9CvUkTlS2Fmu7wRKqQcFkqGQxFUAzDWy4qZpQCnF68utoCeqqxz-tLXv_Y9pZTol_nxT7fhNVl71uHq7_S4zoHqLhQgJuRfAbEk38FifykImvQnmyJcG-nwLQt46EYBJ5iNc2Gr3-6ZBJ5k67jDjcPogQr0hdc0H1g',
  cafeInterior:
    'https://lh3.googleusercontent.com/aida/ALJJyrCLsv7jLO_GRwT0w0t8CBd7htNSeRoqHUTpWCg-Ql9eqjtMTvtGinxpk15HolJXaqKuVQOCXl_-BSYPROFf-3oTg-b8VhRk-TyoCBOlYYCUihoqVJb4dJTnQleqPOTN7oKwrguMzqsPc4lmKHW-59Zs1hpC3oukM8bbfx5jVA9s06aqkuf2Ch1-ezvUpt_PthPYWv3InR95hXp7cVofkcmrrfY0eVlCRRjHckKZvn8jPALPY2dJUA',
  caPheDen:
    'https://lh3.googleusercontent.com/aida/ALJJyrAeJzEwf2H--7EdxqecIFdxU56w1_uBFCclGklvHzljzwo1RlH79chEqN8BN4D97ReNNESTaaPMz9z_2NvhcYGUyigvH25U_WGV5EuZ2U0HIOLQbTsGkKR23JG2MHkPsfJoL3TP1_1rSR3wzCoNe9Ko5wNY387WY5UdphbOPAidyn-ytdQpcpOIIAoiMnz_gm9QPbPHix0ja_-8XjprL2GIH8aOLS1NX_JMnmyIk8bu2E1F',
  caPheSuaDa:
    'https://lh3.googleusercontent.com/aida/ALJJyrAKDiev0o2Gvol7xyhiVA3NAbyZdtqpcZFnSwSIIlMSMLhYAk-YTfhJnySdmp0_MStv2wIoZWQtwecL6NG6OkqO3tkhntEVGMWqgqhFI254Z_3McT7FwjWyCnCxa2TwIy5nzRJwjABvSlSuRwmUr0s8IEMdFiKsW0GjR9wtAQWP-dXuC7qlVIR-MuCiqGg9fAsrVHZkR5bVFHK80NzpwSsVyXNDU5XlSGogmkCjAb4UqZdu39NE',
  bacXiu:
    'https://lh3.googleusercontent.com/aida/ALJJyrAbvApXxDFxOmtapIuGTbMx5gNW56w0ROrpj8JXR8PY_g9DWtRjsuOhouQcKEe1Uv3VJIx8kTUEXbec2AIL6W5f2x_1MlUCVTOAJkl-1QVkm1s0nAdZlLbMUEB6CRFTRT4ht74tOZeUffRkUCXrw2mtmC2hu8MNDxzbF5xth3pDH7tl_CEDgjhKADG6DebbYbCfq_cgCz4RNZFD3l0vGnhn2gs8CtTtzlFLiDu2sVoo',
  cappuccinoLatte:
    'https://lh3.googleusercontent.com/aida/ALJJyrBTAUytVhOI6DQ1jBblrbBvaV0CnYFsq0Sknny5YZc7Fk0ogN5hlCwMnMGPAG6k9AUqlr0ualK-Oihaj73abzDVnfA50O_8BWhzXZ9HsMFQWMYxnLEoth43uHxTaBBI8qaRwJ80EP5bFHWYY04o2-hAkMbld4Sd38DYAQ_2ZBVkx6rF_liyU2WjCa09bmmc8RjjYXZp_CVAU760Gobwi6t_inBjhLr3PVGFOBUfuB2eThJyuhclh5p9xA',
  traSuaTranChau:
    'https://lh3.googleusercontent.com/aida/ALJJyrDO_mB-N24WyMQp90j14S4ftDYiWZowVAir_oGtSpBE8Hryy44w2vS6LSKJTDd3XmaLaZZIBZknaGIcgV6SXeH1v6Sqv1f-kZ94zrDsjERSvDbElu4LnvDog8WowyUooygiNXX8185V9szmhKdpGB-T6-uTDRSYGoh9ZTEFllIY888PsyTusML7T5HBdxVaPSb54uO6I7GiTSBM21WObZHiOTDVEJMU8GWh6ZHKNZ6FP-jcLqcM0o4uK2Bx',
  traDaoCamSa:
    'https://lh3.googleusercontent.com/aida/ALJJyrCiuSJ5_NtEuawcccdRtmt6jDTQ36c2lLqPRIAZfw3d-cN3VlcbubmAstMlFc0B9TEswEA6sRXgYsT7NpdsapWef7Ze-sQp4U-4Giisd3sHfQLIlYuykdBWm6VTQQpdlyvbL_d1G1xJ7ybhv-2JAIEejqf3TEAd8DwFIqVnFhsV4379xJff11YEYjBCg0k5vfsw2AINOt3Ei6ucROdUvByPmenTvL1f4h5LoxSc-ybxp5wNlr5oyu0K',
  nuocEpCam:
    'https://lh3.googleusercontent.com/aida/ALJJyrDpifPX0wEljWDSGquztkovcsLw6xOEpDQ_ennsjsiG87s9xfPjZ9gnO_1cKSJ4Jphpw18tCqnij8mPJmvaAxQ0SJMSRqrb1buPy5GmGOsnDTJnLoJwVKZfv_sWethmRyC7uDMU6gjxX3_vz5kloLvfiAgR0_FlkJRIhvVuenbTQVKIZeF8kiBHGxWk0GyRvTxYlCFPysl3iOnY8tZF-t1TQ1ikpE0QnnlnK6HbqFUx1gJAsQ',
  nuocEpDuaHau:
    'https://lh3.googleusercontent.com/aida/ALJJyrDl4NHrLkiYAspCGVRAw1GZUah9icjevBafPEKynuT9boSrgGmnNguKs2qpdu0Cty6-pYJV9WWhvgzkdue0DRypmNj3x-fWw52ACBX-fH9jKH7nQjwwOeoOMEmVXIuTqh6EkEBA02rMFgAuyvzIXtIzmvsUy4tttaXszhShXgSLBCectrfou6pCKXHm2-uqqVeNSrICyOzLWXUtT-1rjbX2JtH82PH_OCxeQORTJaBCE8feEJJikej_0A',
  traXanhMatcha:
    'https://lh3.googleusercontent.com/aida/ALJJyrAS8HxJ5_1TUM3emul1El6BWBsMJykZdnIrPv69UyaWspiPwi2m-mWBeiukEgaM9uPOJOLibPzxnVYkkWqfj4ID3MZdv-1-lY0KFAt1T0-0POmt_9Irq9wZEbu6eo-e9aF9_L2xB7opI0rEI0CxetnHQpv-p97j9c6eu_XXZjBy-rTx0J-wB2Ul5hQMk1X6wpqbVye7tJxsad7KXGZH9u4mcnRZiqpKz0XUA79D9TMipSho3Vwjj893nw',
} as const;

export const INITIAL_MENU: MenuItem[] = [
  {
    id: 'ca-phe-den',
    name: 'Cà phê đen',
    nameZh: '黑咖啡',
    nameEn: 'Black Coffee',
    category: 'Cà phê',
    priceM: 30000,
    description: 'Robusta rang mộc pha phin đậm đà nguyên bản.',
    descriptionZh: '纯正罗布斯塔现滴黑咖啡，醇厚浓郁。',
    descriptionEn: 'Signature slow-drip dark roast Robusta.',
    image: STITCH_IMAGES.caPheDen,
    inStock: true,
    featured: true,
    soldToday: 29,
  },
  {
    id: 'ca-phe-sua-da',
    name: 'Cà phê sữa đá',
    nameZh: '冰炼乳咖啡',
    nameEn: 'Iced Milk Coffee',
    category: 'Cà phê',
    priceM: 35000,
    description: 'Phin truyền thống đậm vị, sữa đặc béo thơm.',
    descriptionZh: '传统滴滤浓缩搭配香浓炼乳与冰块。',
    descriptionEn: 'Classic Vietnamese phin coffee with sweet condensed milk.',
    image: STITCH_IMAGES.caPheSuaDa,
    inStock: true,
    soldToday: 64,
  },
  {
    id: 'bac-xiu',
    name: 'Bạc xỉu',
    nameZh: '白咖啡',
    nameEn: 'White Coffee',
    category: 'Cà phê',
    priceM: 40000,
    description: 'Nhiều sữa tươi thanh nhẹ, thoảng hương cà phê.',
    descriptionZh: '顺滑鲜奶融合淡雅咖啡香气。',
    descriptionEn: 'Creamy layered milk with a light espresso kiss.',
    image: STITCH_IMAGES.bacXiu,
    inStock: true,
    soldToday: 39,
  },
  {
    id: 'cappuccino',
    name: 'Cà phê Cappuccino',
    nameZh: '卡布奇诺',
    nameEn: 'Cappuccino',
    category: 'Cà phê',
    priceM: 45000,
    description: 'Espresso Ý kết hợp bọt sữa mịn sánh.',
    descriptionZh: '意式浓缩咖啡配绵密奶泡。',
    descriptionEn: 'Rich Italian espresso topped with velvety microfoam.',
    image: STITCH_IMAGES.cappuccinoLatte,
    inStock: true,
    soldToday: 22,
  },
  {
    id: 'latte',
    name: 'Latte',
    nameZh: '拿铁咖啡',
    nameEn: 'Latte',
    category: 'Cà phê',
    priceM: 45000,
    description: 'Sữa tươi đánh nóng hoà quyện espresso dịu nhẹ.',
    descriptionZh: '温热牛奶与柔和意式浓缩完美融合。',
    descriptionEn: 'Steamed fresh milk poured over balanced espresso.',
    image: STITCH_IMAGES.cappuccinoLatte,
    inStock: true,
    soldToday: 18,
  },
  {
    id: 'tra-sua-tran-chau',
    name: 'Trà sữa trân châu',
    nameZh: '珍珠奶茶',
    nameEn: 'Bubble Milk Tea',
    category: 'Trà sữa',
    priceM: 45000,
    description: 'Hồng trà ủ lạnh cùng trân châu đường đen dẻo mềm.',
    descriptionZh: '冷萃红茶搭配软糯黑糖珍珠。',
    descriptionEn: 'Cold-steeped black tea with chewy brown-sugar pearls.',
    image: STITCH_IMAGES.traSuaTranChau,
    inStock: true,
    featured: true,
    soldToday: 33,
  },
  {
    id: 'tra-dao-cam-sa',
    name: 'Trà đào cam sả',
    nameZh: '蜜桃香茅橙茶',
    nameEn: 'Peach Lemongrass Tea',
    category: 'Trà trái cây',
    priceM: 45000,
    description: 'Đào miếng giòn ngọt, cam vàng và hương sả tươi mát.',
    descriptionZh: '脆甜黄桃果肉搭配鲜橙与清新香茅。',
    descriptionEn: 'Crisp peach slices, sweet orange, and fragrant lemongrass.',
    image: STITCH_IMAGES.traDaoCamSa,
    inStock: true,
    soldToday: 48,
  },
  {
    id: 'nuoc-ep-cam',
    name: 'Nước ép cam tươi',
    nameZh: '鲜榨橙汁',
    nameEn: 'Fresh Orange Juice',
    category: 'Nước ép',
    priceM: 40000,
    description: 'Cam sành vắt tươi nguyên chất giàu vitamin C.',
    descriptionZh: '100%鲜榨青皮橙，富含维生素C。',
    descriptionEn: 'Pure pressed green orange juice rich in vitamin C.',
    image: STITCH_IMAGES.nuocEpCam,
    inStock: true,
    soldToday: 15,
  },
  {
    id: 'nuoc-ep-dua-hau',
    name: 'Nước ép dưa hấu',
    nameZh: '鲜榨西瓜汁',
    nameEn: 'Watermelon Juice',
    category: 'Nước ép',
    priceM: 35000,
    description: 'Dưa hấu đỏ ép lạnh thanh mát giải nhiệt.',
    descriptionZh: '冷压红瓤西瓜汁，清爽解暑。',
    descriptionEn: 'Chilled cold-pressed red watermelon refresher.',
    image: STITCH_IMAGES.nuocEpDuaHau,
    inStock: true,
    soldToday: 19,
  },
];

export const INITIAL_TABLES: CafeTable[] = [
  { id: 't1', name: 'Bàn 01', area: 'Trong nhà', status: 'empty', items: [] },
  {
    id: 't2',
    name: 'Bàn 02',
    area: 'Trong nhà',
    status: 'serving',
    orderId: '#DH001232',
    customer: 'Trần Hoàng Nam',
    items: [
      { name: 'Cà phê sữa đá (M)', note: 'Vừa đường • Vừa đá', qty: 1, price: 35000 },
      { name: 'Bạc xỉu (M)', note: 'Ít đường • Vừa đá', qty: 1, price: 40000 },
      { name: 'Nước ép dưa hấu', note: 'Không đường', qty: 1, price: 20000 },
    ],
    printedAt: '09:08',
    kdsCode: '#KDS-02',
  },
  { id: 't3', name: 'Bàn 03', area: 'Sân vườn', status: 'empty', items: [] },
  {
    id: 't4',
    name: 'Bàn 04',
    area: 'Sân vườn',
    status: 'qr-pending',
    orderId: '#DH001233',
    customer: 'Khách lẻ',
    items: [
      { name: 'Trà đào cam sả (M)', note: 'Ít đường • Vừa đá', qty: 1, price: 45000 },
      { name: 'Cà phê Cappuccino (M)', note: 'Nóng • Không đường', qty: 1, price: 45000 },
      { name: 'Cà phê đen (M)', note: 'Ít đường', qty: 1, price: 30000 },
    ],
    printedAt: '09:12',
    kdsCode: '#KDS-04',
  },
  {
    id: 't5',
    name: 'Bàn 05',
    area: 'Khu vực Sân vườn',
    status: 'qr-pending',
    orderId: '#DH001234',
    customer: 'Nguyễn Minh Anh (VIP)',
    items: [
      { name: 'Cà phê sữa đá (M)', note: 'Vừa đường • Vừa đá', qty: 1, price: 35000 },
      { name: 'Trà đào cam sả (M)', note: 'Ít đường • Vừa đá', qty: 1, price: 45000 },
    ],
    discount: 12000,
    voucherCode: 'CAFE15',
    printedAt: '09:15',
    kdsCode: '#KDS-05',
  },
  {
    id: 't6',
    name: 'Bàn 06',
    area: 'Trong nhà',
    status: 'serving',
    orderId: '#DH001230',
    customer: 'Lê Gia Huy',
    items: [{ name: 'Trà sữa trân châu (M)', note: '70% đường • Ít đá', qty: 1, price: 45000 }],
    printedAt: '09:02',
    kdsCode: '#KDS-06',
  },
  { id: 't7', name: 'Bàn 07', area: 'Ban công', status: 'empty', items: [] },
  {
    id: 't8',
    name: 'Bàn 08',
    area: 'Ban công',
    status: 'serving',
    orderId: '#DH001229',
    customer: 'Phạm Thu Hà',
    items: [
      { name: 'Latte (M)', note: 'Nóng • Vừa sữa', qty: 1, price: 45000 },
      { name: 'Nước ép dưa hấu', note: 'Ít đá', qty: 1, price: 35000 },
    ],
    printedAt: '08:54',
    kdsCode: '#KDS-08',
  },
];

export const INITIAL_TRANSACTIONS: TransactionRecord[] = [
  {
    id: 'tx-1',
    orderId: '#DH001234',
    tableOrGuest: 'Bàn 05 • Nguyễn Minh Anh',
    tableShort: 'Bàn 05',
    method: 'VietQR (MB Bank)',
    amount: 68000,
    status: 'pending',
    statusLabel: 'Chờ xác nhận',
    time: '16:30',
    channel: 'dinein',
    items: [
      { name: 'Cà phê sữa đá', image: STITCH_IMAGES.caPheSuaDa },
      { name: 'Trà xanh', image: STITCH_IMAGES.traXanhMatcha },
    ],
  },
  {
    id: 'tx-2',
    orderId: '#DH001235',
    tableOrGuest: 'Bàn 02 • Khách lẻ',
    tableShort: 'Bàn 02',
    method: 'VietQR (MB Bank)',
    amount: 115000,
    status: 'pending',
    statusLabel: 'Chờ xác nhận',
    time: '16:26',
    channel: 'dinein',
    items: [
      { name: 'Trà đào cam sả', image: STITCH_IMAGES.traDaoCamSa },
      { name: 'Cà phê sữa đá', image: STITCH_IMAGES.caPheSuaDa },
    ],
  },
  {
    id: 'tx-3',
    orderId: '#DH001233',
    tableOrGuest: 'Bàn 08 • Phạm Thu Hà',
    tableShort: 'Bàn 08',
    method: 'Tiền mặt',
    amount: 75000,
    status: 'confirmed',
    statusLabel: 'Đã xác nhận',
    time: '16:20',
    channel: 'dinein',
    items: [
      { name: 'Cà phê sữa đá', image: STITCH_IMAGES.caPheSuaDa },
      { name: 'Trà xanh', image: STITCH_IMAGES.traXanhMatcha },
    ],
  },
  {
    id: 'tx-4',
    orderId: '#DH001232',
    tableOrGuest: 'Mang về • Trần Hoàng Nam',
    tableShort: 'Mang về',
    method: 'VietQR (MB Bank)',
    amount: 90000,
    status: 'confirmed',
    statusLabel: 'Đã xác nhận',
    time: '15:55',
    channel: 'pickup',
    items: [
      { name: 'Trà sữa trân châu', image: STITCH_IMAGES.traSuaTranChau },
      { name: 'Cà phê đen', image: STITCH_IMAGES.caPheDen },
    ],
  },
];

export const INITIAL_ALERTS: StaffAlert[] = [
  {
    id: 'alert-1',
    tableName: 'Bàn 05',
    summary: 'Xin thêm đá / nước lọc',
    time: '09:28',
    status: 'processing',
    staffName: 'Minh Anh',
  },
  {
    id: 'alert-2',
    tableName: 'Bàn 05',
    summary: 'Quét QR mở bàn & gửi đơn #DH001234',
    time: '09:15',
    status: 'done',
  },
];

export const INITIAL_VOUCHERS: VoucherRule[] = [
  {
    id: 'v-1',
    code: 'CAFE15',
    title: 'Ưu đãi hội viên • CAFE15',
    condition: 'Đơn tại bàn từ 60.000đ',
    discountLabel: 'Giảm 15%',
    active: true,
  },
  {
    id: 'v-2',
    code: 'VIP20K',
    title: 'Thành viên VIP • VIP20K',
    condition: 'Dành cho hội viên hạng VIP',
    discountLabel: 'Giảm 20.000đ',
    active: true,
  },
  {
    id: 'v-3',
    code: 'HAPPY14H',
    title: 'Giờ vàng buổi chiều • HAPPY14H',
    condition: '14:00 – 17:00 hằng ngày • Toàn menu',
    discountLabel: 'Giảm 20%',
    active: true,
  },
  {
    id: 'v-4',
    code: 'TRA25',
    title: 'Ưu đãi món mới • TRA25',
    condition: 'Áp dụng riêng cho Trà đào cam sả',
    discountLabel: 'Giảm 10.000đ',
    active: true,
  },
];

export const INITIAL_ZNS_LOGS: ZnsLogItem[] = [
  {
    id: 'z-1',
    title: 'ZNS Xác nhận đơn #DH001234',
    body: 'Khách hàng Nguyễn Minh Anh • Thanh toán MoMo 85.000đ thành công.',
    time: '16:30',
    meta: 'Độ trễ 0,8s',
    status: 'sent',
  },
  {
    id: 'z-2',
    title: 'ZNS Biến động điểm tích luỹ',
    body: 'Trần Bảo Ngọc (+15 điểm) • Tổng điểm hiện có: 335 điểm (Hạng Thân thiết).',
    time: '16:15',
    meta: 'Tự động theo giá trị đơn',
    status: 'sent',
  },
];

export const INITIAL_LOYALTY_HISTORY: LoyaltyEvent[] = [
  { id: 'l-1', title: 'Mua hàng', date: '19/12/2026', delta: 50 },
  { id: 'l-2', title: 'Mua hàng', date: '16/12/2026', delta: 30 },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n-1',
    icon: 'celebration',
    title: 'Khuyến mãi đặc biệt!',
    body: 'Giảm ngay 15% cho mọi đơn hàng từ 19/12 - 21/12/2026',
    time: '2 giờ trước',
    image: STITCH_IMAGES.traXanhMatcha,
  },
  {
    id: 'n-2',
    icon: 'coffee',
    title: 'Thêm món mới!',
    body: 'Trà đào cam sả thơm ngon tuyệt hảo.',
    time: '1 ngày trước',
    image: STITCH_IMAGES.traDaoCamSa,
  },
  {
    id: 'n-3',
    icon: 'gift',
    title: 'Tích điểm ngay hôm nay',
    body: 'Để nhận nhiều ưu đãi hấp dẫn hơn!',
    time: '2 ngày trước',
    image: STITCH_IMAGES.caPheSuaDa,
  },
];

export const INITIAL_RBAC: RbacRow[] = [
  {
    id: 'r-admin',
    role: 'Admin / Chủ quán',
    viewRevenue: true,
    confirmVietQr: true,
    printKitchen: true,
    manageVoucherRbac: true,
  },
  {
    id: 'r-cashier',
    role: 'Thu ngân',
    viewRevenue: false,
    confirmVietQr: true,
    printKitchen: true,
    manageVoucherRbac: false,
  },
  {
    id: 'r-barista',
    role: 'Pha chế / Bếp',
    viewRevenue: false,
    confirmVietQr: false,
    printKitchen: true,
    manageVoucherRbac: false,
  },
  {
    id: 'r-waiter',
    role: 'Phục vụ bàn',
    viewRevenue: false,
    confirmVietQr: false,
    printKitchen: false,
    manageVoucherRbac: false,
  },
];

export const REVENUE_7_DAYS = [
  { label: 'T2', value: 8.4, pct: 56 },
  { label: 'T3', value: 9.2, pct: 62 },
  { label: 'T4', value: 10.1, pct: 68 },
  { label: 'T5', value: 9.8, pct: 65 },
  { label: 'T6', value: 11.6, pct: 78 },
  { label: 'T7', value: 14.2, pct: 95 },
  { label: 'Hôm nay', value: 12.4, pct: 84, isToday: true },
];

export function formatVnd(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')}đ`;
}

export function getItemPriceBySize(baseM: number, size: 'S' | 'M' | 'L'): number {
  if (size === 'S') return Math.max(0, baseM - 5000);
  if (size === 'L') return baseM + 5000;
  return baseM;
}

export function nowTimeLabel(): string {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

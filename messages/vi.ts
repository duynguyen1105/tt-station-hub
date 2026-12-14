/**
 * Centralized Vietnamese UI strings. All user-facing text lives here so the
 * codebase itself stays in English. Import `vi` and reference nested keys.
 */
export const vi = {
  appName: 'Hồ sơ Trạm Trường Thịnh',
  appShortName: 'Hồ sơ Trạm',
  appDescription: 'Hệ thống quản lý hồ sơ trạm xăng dầu Trường Thịnh',

  nav: {
    overview: 'Trang tổng thể',
    stations: 'Trạm',
    review: 'Cần duyệt',
    upload: 'Tải ảnh',
    misaReport: 'Báo cáo MISA',
    settings: 'Cài đặt',
    admin: 'Quản trị',
  },

  stationTabs: {
    overview: 'Tổng quan',
    shifts: 'Chốt ca',
    documents: 'Giấy tờ pháp lý',
    inventory: 'Quản lý kho',
    debts: 'Quản lý công nợ',
    config: 'Cấu hình',
  },

  common: {
    save: 'Lưu',
    cancel: 'Hủy',
    confirm: 'Xác nhận',
    delete: 'Xóa',
    edit: 'Sửa',
    add: 'Thêm',
    close: 'Đóng',
    search: 'Tìm kiếm',
    loading: 'Đang tải...',
    noData: 'Không có dữ liệu',
    actions: 'Thao tác',
    approve: 'Duyệt',
    reject: 'Từ chối',
    correct: 'Sửa số',
    fromDate: 'Từ ngày',
    toDate: 'Đến ngày',
    // The bộ lọc itself, which is an icon and so needs saying out loud for anyone
    // who can't see it, and the two things every bộ lọc offers.
    filterMenu: 'Bộ lọc',
    filterAll: 'Tất cả',
    clearDateFilter: 'Bỏ lọc theo ngày',
    // Back to everything outstanding in one action, rather than emptying each
    // control by hand or editing the URL.
    clearFilter: 'Xóa bộ lọc',
    // The ready-made khoảng ngày, each of which is worth exactly the two ngày it sets.
    today: 'Hôm nay',
    thisMonth: 'Tháng này',
    lastMonth: 'Tháng trước',
    pagePrev: '← Trước',
    pageNext: 'Sau →',
    pageOf: 'Trang',
    // The phiếu (chốt ca, biên bản giao nhận) handed to the Zalo nhóm as a PDF or one image.
    print: 'In / Lưu PDF',
    saveImage: 'Lưu ảnh',
    saveImageFailed: 'Không tạo được ảnh — thử lại, hoặc dùng In / Lưu PDF.',
  },

  auth: {
    login: 'Đăng nhập',
    loggingIn: 'Đang đăng nhập...',
    logout: 'Đăng xuất',
    email: 'Email',
    password: 'Mật khẩu',
    loginSubtitle: 'Đăng nhập để tiếp tục',
    invalidEmail: 'Email không hợp lệ',
    passwordRequired: 'Vui lòng nhập mật khẩu',
    showPassword: 'Hiện mật khẩu',
    hidePassword: 'Ẩn mật khẩu',
    loginFailed: 'Đăng nhập thất bại. Kiểm tra lại email và mật khẩu.',
    accountSuspended: 'Tài khoản đã bị ngưng hoạt động. Vui lòng liên hệ quản trị viên.',
  },

  roles: {
    admin: 'Quản trị viên',
    accountant: 'Kế toán',
    viewer: 'Người xem',
  },

  dashboard: {
    welcome: 'Xin chào,',
  },

  errors: {
    generic: 'Đã có lỗi xảy ra. Vui lòng thử lại.',
    uploadFailed: 'Tải file lên thất bại — kiểm tra mạng rồi thử lại.',
    unauthorized: 'Bạn không có quyền truy cập.',
    notFound: 'Không tìm thấy dữ liệu.',
    missingOpening: 'Chưa có chỉ số đầu ca — vui lòng nhập trước khi duyệt.',
    confirmAnomalies: (anomalies: string[]) =>
      `Chỉ số đang bị cảnh báo: ${anomalies.join(', ')}. Hãy kiểm tra ảnh rồi xác nhận duyệt.`,
  },

  fuelArea: {
    FUEL_AREA_1: 'Vùng 1',
    FUEL_AREA_2: 'Vùng 2',
  },

  misaSettings: {
    title: 'Cài đặt MISA',
    prices: 'Giá bán lẻ',
    config: 'Cấu hình',
    fuelMap: 'Map nhiên liệu',
    station: 'Trạm',
    fuel: 'Nhiên liệu',
    effectiveDate: 'Ngày áp dụng',
    unitPrice: 'Đơn giá',
    addPrice: 'Thêm giá',
    current: 'Hiện hành',
    noPrice: 'Chưa có giá',
    pendingFrom: (date: string) => `từ ${date}`,
    historyTitle: (fuel: string, area: string) => `Lịch sử giá ${fuel} — ${area}`,
    noPriceHistory: 'Chưa có giá nào cho nhiên liệu này ở vùng này.',
    noPriceHistoryAllAreas: 'Chưa có giá nào cho nhiên liệu này.',
    bothAreas: 'Cả hai vùng',
    kyTitle: 'Thêm kỳ điều chỉnh giá',
    blankMeansUnchanged: 'Để trống ô của nhiên liệu không đổi giá trong kỳ này.',
    kyEmpty: 'Chưa nhập giá nào cho kỳ này.',
    dateHasKy: 'Ngày này đã có kỳ điều chỉnh giá. Nhập giá để sửa kỳ đó, để trống thì giữ nguyên.',
    noStations: 'Chưa có trạm nào. Hãy chạy seed dữ liệu trước.',
    invalidPrice: 'Vui lòng nhập đơn giá hợp lệ.',
    selectDate: 'Vui lòng chọn ngày áp dụng.',
    configNote: 'Cấu hình MISA chung cho toàn công ty: các tài khoản kế toán.',
    fuelMapNote: 'Những nhiên liệu trạm này bán, cùng mã hàng và kho MISA của từng loại.',
    revenueAccount: 'TK doanh thu',
    costAccount: 'TK giá vốn',
    stockAccount: 'TK kho',
    creditDebitAccount: 'TK nợ (bán nợ)',
    cashDebitAccount: 'TK nợ (bán lẻ)',
    productCode: 'Mã hàng',
    productName: 'Tên hàng',
    warehouseCode: 'Kho',
    unit: 'ĐVT',
    edit: 'Chỉnh sửa',
    editConfig: 'Chỉnh sửa cấu hình',
    editFuelMap: 'Chỉnh sửa map nhiên liệu',
    // Thêm nhiên liệu on a trạm's Cấu hình: taking on a nhiên liệu of the danh mục, not
    // adding one to the danh mục — vi.misaSettings.addFuel is that other button.
    addFuelMap: 'Thêm nhiên liệu',
    selectFuel: 'Chọn nhiên liệu',
    fuelMapEmpty:
      'Trạm chưa khai báo nhiên liệu nào. Bấm Thêm nhiên liệu để khai báo loại đầu tiên.',
    productCodeNote:
      'Mã hàng cũng là chữ in trên biển trụ bơm và biển hầm, nên hãy nhập đúng chuỗi đang in ở trạm.',
    noConfig: 'Chưa có cấu hình MISA chung.',
    fuelAreaLabel: 'Vùng',
    fuelAreaNote: 'Vùng quyết định bảng giá bán lẻ áp dụng cho trạm khi xuất MISA.',
    saved: 'Đã lưu',
    addFuel: 'Thêm nhiên liệu',
    editFuel: 'Sửa nhiên liệu',
    fuelName: 'Tên nhiên liệu',
    fuelActions: (fuel: string) => `Tùy chọn ${fuel}`,
    areaIndependent: 'Một giá toàn quốc',
    areaIndependentHint:
      'Xăng và dầu có giá riêng theo từng vùng. Chỉ phụ gia như URE mới bán một giá cho cả nước.',
    fuelNameRequired: 'Vui lòng nhập tên nhiên liệu.',
    fuelNameTaken: (name: string) => `Tên đã tồn tại — trùng khóa với ${name}.`,
    unknownFuel: (fuelType: string) => `Nhiên liệu không có trong danh mục: ${fuelType}`,
    inactiveFuel: (name: string) => `Nhiên liệu đã ngừng sử dụng: ${name}`,
    // What is holding a nhiên liệu, one line per kind, as the refusal to xóa lists them.
    fuelUsage: {
      fuelMaps: (count: number) => `${count} trạm đã map nhiên liệu`,
      dispensers: (count: number) => `${count} trụ bơm`,
      prices: (count: number) => `${count} kỳ giá`,
      inventory: (count: number) => `${count} dòng tồn kho`,
      movements: (count: number) => `${count} dòng biến động tồn kho`,
      openingBalances: (count: number) => `${count} số đầu kỳ`,
      imports: (count: number) => `${count} phiếu nhập`,
      tankDips: (count: number) => `${count} lần đo hầm`,
      debtVisits: (count: number) => `${count} lượt bán nợ`,
    },
    deleteFuel: 'Xóa nhiên liệu',
    deactivateFuel: 'Ngừng sử dụng',
    reactivateFuel: 'Dùng lại',
    fuelInactive: 'Đã ngừng',
    fuelUnused: (name: string) => `${name} chưa được dùng ở đâu. Xóa khỏi danh mục nhiên liệu?`,
    fuelInUse: (name: string) => `Không thể xóa ${name} — nhiên liệu này đang được dùng bởi:`,
    fuelDeactivateHint:
      'Ngừng sử dụng sẽ ẩn nhiên liệu khỏi các ô chọn nhưng giữ nguyên toàn bộ dữ liệu và lịch sử giá.',
    fuelDeleted: 'Đã xóa nhiên liệu',
    fuelDeactivated: 'Đã ngừng sử dụng nhiên liệu',
    fuelReactivated: 'Đã dùng lại nhiên liệu',
    fuelUsageLoadError: 'Không kiểm tra được nhiên liệu này. Vui lòng thử lại.',
    // Refused because this trạm does not sell it — not because the danh mục lacks it.
    notStationFuel: (name: string) => `Trạm này không bán ${name}.`,
    // Shown where an ô chọn would be if the trạm had declared a nhiên liệu, so an empty
    // dropdown never appears without saying what to do about it.
    noStationFuels: 'Trạm chưa khai báo nhiên liệu nào.',
    noStationFuelsLink: 'Khai báo ở Cấu hình',
    // What is still holding a nhiên liệu at one trạm, as the refusal to xóa nó khỏi
    // trạm lists them — the trụ by tên, the tồn kho by số lít, so kế toán reads what to
    // clear first.
    stationFuelUsage: {
      dispensers: (names: string) => `Trụ đang bơm nhiên liệu này: ${names}`,
      stock: (liters: string) => `Tồn kho còn ${liters} lít`,
    },
    removeFuelMap: 'Xóa khỏi trạm',
    removeFuelMapConfirm: (name: string) =>
      `Trạm này ngừng bán ${name}? Dòng map nhiên liệu sẽ bị xóa.`,
    removeFuelMapBlocked: (name: string) => `Chưa thể xóa ${name} khỏi trạm — vẫn còn:`,
    removeFuelMapBlockedHint: 'Hãy ngừng trụ và đưa tồn kho về 0, rồi xóa lại.',
    removeFuelMapExportWarning:
      'Ca, phiếu nhập và công nợ cũ giữ nguyên, nhưng xuất lại MISA một ca cũ của nhiên liệu này sẽ lỗi vì không còn mã hàng.',
    fuelMapRemoved: 'Đã xóa nhiên liệu khỏi trạm',
    fuelMapUsageLoadError: 'Không kiểm tra được nhiên liệu này ở trạm. Vui lòng thử lại.',
  },

  // Trụ bơm on a trạm's Cấu hình: hầm it draws from and the đồng hồ a ca asks for.
  dispensers: {
    title: 'Hầm & trụ bơm',
    note: 'Mỗi hầm chứa một nhiên liệu; một trụ có thể hút từ nhiều hầm cùng nhiên liệu.',
    empty:
      'Trạm chưa có hầm hay trụ nào. Bấm Thêm hầm để khai báo hầm đầu tiên, rồi chọn Thêm trụ trong menu của hầm.',
    emptyNoFuels:
      'Trạm chưa có hầm hay trụ nào. Hãy khai báo nhiên liệu ở Map nhiên liệu trước, rồi mới tạo được hầm.',
    add: 'Thêm trụ',
    edit: 'Chỉnh sửa trụ',
    actions: (name: string) => `Tùy chọn ${name}`,
    pumpNumber: 'Số trụ',
    pumpNumberNote:
      'Số in trên biển trụ. Số này sinh ra mã trụ để AI khớp ảnh chụp biển, nên lắp xong là cố định.',
    // Đổi nhiên liệu is for a trụ hoán cải thật ngoài trạm, so the note says what the
    // change does and does not reach.
    fuelEditNote:
      'Chỉ đổi khi trụ được hoán cải thật. Ca đã chốt vẫn giữ nhiên liệu lúc chốt; ca sau này ghi theo nhiên liệu mới.',
    convert: 'Đổi nhiên liệu',
    convertTitle: (name: string) => `Đổi nhiên liệu ${name}?`,
    // Says the tồn kho out loud: hoán cải một trụ không chuyển lít nào giữa hai nhiên
    // liệu — hầm được rút cạn và đổ lại ngoài thực tế, và đó là việc của kho.
    convertBody: (from: string, to: string) =>
      `Từ giờ ca của trụ này được ghi theo ${to}. Ca đã chốt vẫn giữ ${from}, trên mọi màn hình và khi xuất lại MISA. Tồn kho không được chuyển từ ${from} sang ${to} — hầm phải được rút cạn và đổ lại ngoài thực tế, rồi ghi bằng phiếu nhập và điều chỉnh kho.`,
    tank: 'Hầm',
    tankNote:
      'Không có hầm dành cho trụ lấy từ bồn rời như URE — trụ đó không có trong ô chọn hầm của phiếu nhập và không được đối chiếu barem.',
    noTank: 'Không có hầm',
    tankFuel: (fuel: string) => `Trụ bán ${fuel}, theo các hầm đã chọn.`,
    sameFuelHint: 'Chỉ chọn thêm hầm chứa cùng nhiên liệu.',
    alsoFrom: (names: string) => `cũng hút từ ${names}`,
    notStationTank: 'Hầm này không thuộc trạm.',
    tanksMixedFuel: 'Các hầm của một trụ phải chứa cùng một nhiên liệu.',
    meters: 'Đồng hồ',
    electronicMeter: 'Đồng hồ điện tử',
    mechanicalMeter: 'Đồng hồ cơ',
    metersNote:
      'Ca chỉ đòi ảnh của đồng hồ trụ có. Bỏ tích đồng hồ cơ thì trụ này không bị báo thiếu ảnh đồng hồ cơ.',
    inactive: 'Đã ngừng',
    deactivate: 'Ngừng sử dụng',
    reactivate: 'Dùng lại',
    deactivateTitle: (name: string) => `Ngừng sử dụng ${name}?`,
    deactivateBody:
      'Trụ rời khỏi các ô chọn và ca không còn chờ ảnh của nó nữa. Chỉ số và lịch sử đồng hồ của trụ giữ nguyên, và trụ dùng lại được bất cứ lúc nào.',
    reactivateTitle: (name: string) => `Dùng lại ${name}?`,
    reactivateBody: 'Trụ trở lại các ô chọn và ca chờ ảnh của nó như trước.',
    deactivated: 'Đã ngừng sử dụng trụ',
    reactivated: 'Đã dùng lại trụ',
    saved: 'Đã lưu trụ bơm',
    numberRequired: 'Vui lòng nhập số trụ.',
    // A trạm has one of each số trụ (the plate the AI matches); a trụ drawing from one
    // more hầm is Sửa'd, not added again.
    numberTaken: (name: string) =>
      `Trạm đã có ${name} — mỗi số trụ chỉ có một. Muốn ${name} lấy thêm từ hầm này thì bấm ⋯ ở dòng ${name} → Sửa, tích thêm hầm rồi Lưu.`,
    fuelRequired: 'Vui lòng chọn nhiên liệu.',
    meterRequired: 'Trụ phải có ít nhất một đồng hồ, nếu không ca sẽ không chờ ảnh nào của trụ.',
    noElectronicMeter: 'Trụ không có đồng hồ điện tử.',
    noMechanicalMeter: 'Trụ không có đồng hồ cơ.',
  },

  tanks: {
    add: 'Thêm hầm',
    edit: 'Chỉnh sửa hầm',
    remove: 'Xóa hầm',
    actions: (name: string) => `Tùy chọn ${name}`,
    column: 'Hầm / Trụ',
    capacity: 'Dung tích',
    tankNumber: 'Số hầm',
    tankNumberNote:
      'Số hầm in trên biên bản giao nhận. Đo hầm và phiếu nhập gọi hầm theo số này, nên tạo xong là cố định.',
    fuelNote: 'Mọi trụ hút từ hầm này bán nhiên liệu này.',
    fuelEditNote:
      'Chỉ đổi khi hầm được hoán cải thật. Mọi trụ hút từ hầm đổi theo; ca đã chốt vẫn giữ nhiên liệu lúc chốt.',
    sharedFuelChange: (pumps: string) =>
      `Không thể đổi nhiên liệu hầm này vì ${pumps} còn hút từ hầm khác. Bỏ liên kết hầm kia trước.`,
    capacityK: 'Dung tích (nghìn lít)',
    capacityNote:
      'Nhập 25 cho hầm 25.000 lít; để trống nếu chưa rõ. Dung tích được đối chiếu với barem.',
    convertTitle: (name: string) => `Đổi nhiên liệu ${name}?`,
    // Names the trụ that move with the hầm, so nobody converts a hầm without seeing
    // which trụ start selling something else.
    convertBody: (from: string, to: string, pumps: string) =>
      `${pumps ? `${pumps} hút từ hầm này sẽ được ghi theo ${to} từ ca sau; ca` : 'Ca'} đã chốt vẫn giữ ${from}, trên mọi màn hình và khi xuất lại MISA. Tồn kho không được chuyển từ ${from} sang ${to} — hầm phải được rút cạn và đổ lại ngoài thực tế, rồi ghi bằng phiếu nhập và điều chỉnh kho.`,
    removeTitle: (name: string) => `Xóa ${name}?`,
    removeBody:
      'Hầm chưa có trụ nào hút từ nó. Đo hầm và phiếu nhập đã ghi cho hầm này vẫn giữ nguyên.',
    noDispensers: 'Chưa có trụ nào hút từ hầm này.',
    saved: 'Đã lưu hầm',
    removed: 'Đã xóa hầm',
    numberRequired: 'Vui lòng nhập số hầm.',
    numberTaken: (name: string) => `Trạm đã có ${name}.`,
    hasDispensers: (name: string, pumps: string) =>
      `${name} vẫn còn ${pumps}. Chuyển các trụ sang hầm khác trước khi xóa.`,
  },

  misaExport: {
    action: 'Xuất MISA',
    // How many ca the Báo cáo MISA list is showing across all its pages, so kế
    // toán can tell whether the period holds what they expect before exporting.
    reportTotal: (count: number) => `${count} ca`,
    // No trạm ticked in the Báo cáo MISA bộ lọc: the screen still answers "what is
    // outstanding everywhere" for anyone with no one trạm in mind.
    reportAllStations: 'Tất cả trạm',
    // The two things kế toán can narrow by, as the bộ lọc menu lists them.
    reportStation: 'Trạm',
    reportSaleDate: 'Ngày bán',
    // More than one trạm ticked, where naming them all would not fit on a chip.
    reportStationCount: (count: number) => `${count} trạm`,
    // Dropping the trạm half of the bộ lọc and leaving the ngày, from its chip.
    reportClearStations: 'Bỏ lọc theo trạm',
    // An empty filtered list, which is the filter matching nothing and never the
    // system holding no ca — a ca is never removed from this list, and exporting
    // one changes nothing about it.
    reportEmptyFiltered: 'Không có ca nào khớp bộ lọc.',
    title: 'Xuất chứng từ bán hàng MISA',
    loading: 'Đang kiểm tra dữ liệu...',
    loadError: 'Không kiểm tra được dữ liệu. Vui lòng thử lại.',
    fuelMathTitle: 'Số lít theo nhiên liệu',
    fuel: 'Nhiên liệu',
    metered: 'Đo được',
    // Số lít bơm ra chỉ để đẩy gió trong ống rồi đổ lại vào hầm: đồng hồ đếm nhưng
    // không ai mua. Trừ khỏi "Đo được", cùng với "Bán nợ", ra đúng "Bán lẻ" mà file
    // MISA ghi — để kế toán thấy vì sao Số lượng khác số đồng hồ trước khi tải file.
    // Trống nghĩa là ca này không trụ nào xả gió, khác với việc nhập số 0.
    airPurge: 'Xả gió',
    credit: 'Bán nợ',
    cash: 'Bán lẻ',
    noFuelData: 'Không có số liệu nhiên liệu.',
    fixListTitle: 'Cần xử lý trước khi xuất',
    fix: 'Sửa',
    warningTitle: 'Cảnh báo',
    negativeCashConfirm: 'Tôi xác nhận số lít bán lẻ âm và vẫn muốn tải file.',
    postingDate: 'Ngày hạch toán',
    voucherDate: 'Ngày chứng từ',
    invoiceDate: 'Ngày hóa đơn',
    // The three files one ca exports: the sales voucher, then the Phiếu thu / Phiếu chi built
    // from its Thu chi tiền mặt – Khách CK table (one line per Thu, one per Chi).
    downloadTitle: 'Tải file MISA',
    downloadSales: 'Chứng từ bán hàng',
    cashVoucher: { receipt: 'Phiếu thu', payment: 'Phiếu chi' },
    downloadCash: (label: string, count: number) => `${label} (${count} dòng)`,
    cashHint:
      'Phiếu thu / Phiếu chi lấy từ bảng Thu chi tiền mặt của ca, dùng Ngày hạch toán và Ngày chứng từ ở trên. Các cột còn lại kế toán tự điền trong MISA.',
    noCashRows: (label: string) => `Ca này không có dòng nào cho ${label}.`,
    // Xuất MISA theo kỳ: the trạm and ngày bán kế toán picks in its own hộp thoại, and
    // one file of each kind holding every chốt'd ca of them.
    rangeAction: 'Xuất MISA theo kỳ',
    rangeTitle: 'Xuất MISA theo kỳ kế toán',
    rangeStations: 'Trạm',
    rangeAllStations: 'Tất cả trạm',
    rangeSaleDate: 'Ngày chốt ca',
    rangeShiftCount: (count: number) => `${count} ca đã chốt`,
    rangeEmpty: 'Không có ca nào đã chốt trong khoảng này.',
    rangeNeedsDates: 'Chọn đủ Từ ngày và Đến ngày.',
    rangeNeedsStation: 'Chọn ít nhất một trạm.',
    rangeProblemsTitle: 'Các ca cần xử lý trước khi xuất',
    rangeWarningTitle: 'Các ca có cảnh báo',
    rangeDatesHint:
      'Mỗi ca dùng ngày bán của chính nó cho Ngày hạch toán và Ngày chứng từ; Ngày hóa đơn là ngày trên ảnh bán nợ. Số chứng từ để trống, kế toán tự đánh số trong MISA.',
    rangeNoCashRows: (label: string) => `Không ca nào trong khoảng này có dòng cho ${label}.`,
    errorCodes: {
      missing_global_config: 'Thiếu cấu hình MISA chung',
      missing_fuel_map: 'Thiếu map nhiên liệu',
      missing_price: 'Thiếu giá bán lẻ',
      customer_without_misa_code: 'Khách nợ chưa có mã MISA',
      visit_without_fuel_type: 'Lượt bán nợ chưa có loại nhiên liệu',
    },
  },

  shiftType: { morning: 'Sáng', afternoon: 'Chiều', night: 'Đêm', full_day: 'Cả ngày' },

  shiftStatus: {
    open: 'Mở',
    collecting_photos: 'Đang nhận ảnh',
    ai_processing: 'AI đang xử lý',
    pending_review: 'Chờ duyệt',
    completed: 'Đã chốt',
    cancelled: 'Đã hủy',
  },

  reviewStatus: {
    pending: 'Chờ xử lý',
    auto_approved: 'Tự duyệt',
    needs_review: 'Cần kiểm tra',
    approved: 'Đã duyệt',
    rejected: 'Từ chối',
    corrected: 'Đã sửa',
  },

  anomalyReasons: {
    reading_decreased: 'Số giảm',
    delta_too_large: 'Chênh lệch lớn',
    meters_diverge: 'Hai đồng hồ lệch',
    low_confidence: 'Độ tin cậy thấp',
    missing_photo: 'Thiếu ảnh',
    missing_opening: 'Chưa có chỉ số đầu',
    amount_mismatch: 'Lệch số tiền',
    duplicate_photo_mismatch: 'Hai ảnh cùng đồng hồ lệch nhau',
    scale_rescaled: 'Dấu thập phân do hệ thống suy ra',
    liters_implausible: 'Số lít bất thường',
    liters_unverified: 'Số lít chưa đối chiếu được',
    liters_rescaled: 'Số lít chỉ khớp ở thang thập phân khác trạm',
    price_implausible: 'Đơn giá bất thường',
    price_mismatch: 'Đơn giá lệch bảng giá',
    photo_date_mismatch: 'Ngày trên ảnh khác ngày ghi nhận',
    pairing_ambiguous: 'Không ghép được ảnh xe với ảnh trụ',
  },

  docStatus: {
    valid: 'Còn hạn',
    expiring_soon: 'Sắp hết hạn',
    expired: 'Hết hạn',
    no_expiry: 'Không thời hạn',
  },

  validityTerm: { '1y': '1 năm', '2y': '2 năm', '5y': '5 năm', none: 'Không thời hạn' },

  movementType: {
    import: 'Nhập',
    sale: 'Bán',
    physical_count: 'Kiểm kê',
    adjustment: 'Điều chỉnh',
  },

  accountants: {
    title: 'Kế toán',
    subtitle: 'Danh sách kế toán và trạm phụ trách.',
    fullName: 'Họ tên',
    username: 'Tên đăng nhập',
    assignedStations: 'Trạm phụ trách',
    accountStatus: 'Tài khoản',
    active: 'Đang hoạt động',
    suspended: 'Đã ngưng hoạt động',
    noStations: 'Chưa phụ trách trạm nào',
    allStations: (count: number) => `Tất cả ${count} trạm`,
    moreStations: (count: number) => `+${count} trạm`,
    otherStations: 'Trạm phụ trách còn lại',
    empty: 'Chưa có kế toán nào.',
    uncoveredNone: 'Mọi trạm đều có kế toán phụ trách.',
    uncoveredPrefix: 'Trạm chưa có kế toán phụ trách:',
    addTitle: 'Thêm kế toán',
    resetPassword: 'Đặt lại mật khẩu',
    newPassword: 'Mật khẩu mới',
    confirmPassword: 'Nhập lại mật khẩu mới',
    password: 'Mật khẩu',
    passwordHint: 'Đọc mật khẩu này cho kế toán — hệ thống không gửi email cho ai.',
    usernameHint:
      'Dùng để đăng nhập, dạng ten@truongthinh.local. Tạo xong không sửa được — nhập kỹ.',
    usernameLocked: 'Tên đăng nhập không đổi được.',
    stationsHint:
      'Một trạm có thể có nhiều kế toán cùng phụ trách. Tích vào trạm đã có người là thêm kế toán này vào đó, không lấy trạm khỏi ai.',
    stationsSelectAll: 'Chọn tất cả',
    suspend: 'Ngưng hoạt động',
    restore: 'Kích hoạt',
    suspendConfirmTitle: 'Ngưng hoạt động tài khoản này?',
    suspendConfirmBody:
      'Người này bị từ chối ngay ở thao tác tiếp theo, không phải đợi tới lần đăng nhập sau. Trạm phụ trách vẫn giữ nguyên để lúc kích hoạt lại là có việc ngay, nhưng những trạm đó được tính là chưa có kế toán cho tới khi đó.',
    restoreConfirmTitle: 'Kích hoạt lại tài khoản này?',
    restoreConfirmBody:
      'Người này đăng nhập lại được ngay, vẫn phụ trách đúng những trạm như trước khi bị ngưng.',
    created: 'Đã tạo kế toán.',
    updated: 'Đã lưu thay đổi.',
    suspendDone: 'Đã ngưng hoạt động tài khoản.',
    restoreDone: 'Đã kích hoạt lại tài khoản.',
    passwordResetDone: 'Đã đặt lại mật khẩu.',
    usernameTaken: 'Tên đăng nhập này đã có người dùng.',
    fullNameRequired: 'Vui lòng nhập họ tên.',
    usernameInvalid: 'Tên đăng nhập phải có dạng ten@truongthinh.local.',
    passwordTooShort: 'Mật khẩu phải có ít nhất 8 ký tự.',
    passwordMismatch: 'Hai mật khẩu không khớp.',
  },

  stations: {
    listTitle: 'Danh sách trạm',
    branch: 'Chi nhánh',
    address: 'Địa chỉ',
    dispensers: 'Trụ bơm',
    viewProfile: 'Xem hồ sơ',
    empty: 'Chưa có trạm nào.',
    code: 'Mã trạm',
    name: 'Tên trạm',
    editInfo: 'Sửa thông tin trạm',
    saved: 'Đã cập nhật trạm.',
    duplicateCode: 'Mã trạm đã được sử dụng.',
    reservedCode: 'Mã trạm này được dành riêng.',
  },

  shifts: {
    title: 'Chốt ca',
    station: 'Trạm',
    date: 'Ngày',
    shiftType: 'Ca',
    employee: 'Nhân viên',
    status: 'Trạng thái',
    electronic: 'Điện tử',
    mechanical: 'Cơ',
    openingElectronic: 'Đầu ĐT',
    closingElectronic: 'Cuối ĐT',
    // Số lít đồng hồ điện tử đo được trong ca: Cuối ĐT trừ Đầu ĐT, chưa trừ gì cả.
    electronicLiters: 'Lít ĐT',
    openingMechanical: 'Đầu Cơ',
    closingMechanical: 'Cuối Cơ',
    // Đồng hồ chỉ đếm lên, nên chỉ số cuối ca nhỏ hơn đầu ca là đọc hoặc nhập sai.
    closingBelowOpening: 'Chỉ số cuối nhỏ hơn chỉ số đầu',
    // Số lít đồng hồ cơ đo được trong ca: Cuối Cơ trừ Đầu Cơ, chưa trừ gì cả.
    mechanicalLiters: 'Lít Cơ',
    // Hai đồng hồ đo cùng số lít, nên khi chúng lệch nhau ô Lít Cơ được đánh dấu và
    // dưới nhãn Trạng thái ghi rõ lệch bao nhiêu — dấu + là đồng hồ điện tử đếm nhiều hơn.
    meterGapHint: (liters: string) => `Lệch ĐT − Cơ: ${liters} lít`,
    // Số lít bơm ra chỉ để đẩy gió trong ống — sau khi hầm hết xăng hoặc sửa đường ống.
    // Hai đồng hồ đều đếm số lít này nhưng không ai mua, và xăng dầu được đổ lại vào
    // hầm. Trống nghĩa là ca này không xả gió, khác với việc nhập số 0.
    airPurge: 'Xả gió',
    airPurgeSaved: 'Đã cập nhật xả gió',
    // Không thể xả ra nhiều hơn số lít đã chạy qua đồng hồ điện tử. Câu từ chối nói
    // luôn mức trần, để kế toán biết phải sửa xuống bao nhiêu chứ không chỉ biết là sai.
    airPurgeAboveMeter: (liters: string) =>
      `Xả gió không được vượt quá Lít ĐT của trụ (${liters} lít)`,
    airPurgeNegative: 'Xả gió không được là số âm',
    // Ô này chỉ nhận con số — dấu phẩy ngăn cách hàng nghìn cũng không nhận, kể cả khi
    // vừa chép lại từ câu từ chối ở trên.
    airPurgeNotANumber: 'Xả gió phải là một con số, ví dụ 20 hoặc 20.5',
    // Thiếu một đầu đồng hồ điện tử thì chưa có Lít ĐT để đối chiếu, nên chưa có mức
    // trần nào cho xả gió — nhập chỉ số đầu/cuối ca trước đã.
    airPurgeNoElectronicLiters: 'Chưa tính được Lít ĐT của trụ nên chưa ghi được xả gió',
    // Số lít của đồng hồ điện tử nhân giá bán lẻ áp dụng cho ngày của ca.
    totalAmount: 'Tổng tiền',
    confidence: 'Độ tin cậy',
    dispenser: 'Trụ',
    complete: 'Chốt ca',
    completing: 'Đang chốt...',
    reopen: 'Mở lại ca',
    reopening: 'Đang mở lại...',
    reopened: 'Đã mở lại ca.',
    reopenTitle: 'Mở lại ca đã chốt?',
    reopenBody:
      'Lượng bán của ca sẽ được hoàn lại vào kho. Sau khi sửa và chốt ca lần nữa, bạn cần xuất lại file MISA.',
    notCompleted: 'Ca này chưa được chốt.',
    alreadyCompleted: 'Ca này đã được chốt.',
    completedLocked: 'Ca đã chốt — quản trị viên cần Mở lại ca trước khi sửa số liệu.',
    laterShiftCompleted: (day: string) =>
      `Ca ngày ${day} đã chốt và đang lấy số này làm số đầu — Mở lại ca ngày ${day} trước, sửa xong thì chốt lại cả hai ca.`,
    cannotCompletePending: 'Vẫn còn số liệu chưa được duyệt trong ca này.',
    cannotCompleteNoReadings: 'Ca này chưa có số liệu trụ bơm.',
    cannotCompletePendingDebts: (n: number) =>
      `Còn ${n} lượt bán nợ chưa duyệt — duyệt hết ở Cần duyệt → Công nợ rồi mới chốt ca.`,
    pendingDebtsNote: (n: number) =>
      `Còn ${n} lượt bán nợ chưa duyệt, chưa tính trong danh sách này.`,
    pendingDebtsLink: 'Duyệt công nợ →',
    // Tồn tiền mặt cuối phiếu chốt ca: tiền mặt nhân viên trạm đang giữ sau ca.
    cashBalance: {
      title: 'Tồn tiền mặt',
      provisional: 'Tạm tính — ca chưa chốt',
      opening: 'Tiền đầu ngày',
      sales: 'Tổng tiền bán',
      receipts: 'Tổng thu',
      payments: 'Tổng chi',
      debts: 'Tổng nợ',
      closing: 'Tồn cuối ngày',
      noOpening: 'Chưa có tiền mặt đầu kỳ của trạm — quản trị viên nhập để bắt đầu tính.',
      beforeOpening: (day: string) =>
        `Ca này trước ngày bắt đầu tính tiền mặt (${day}) nên không có Tồn tiền mặt.`,
      openingFrom: (amount: string, day: string) => `Đầu kỳ: ${amount}, từ ngày ${day}`,
      editOpening: 'Sửa tiền đầu kỳ',
      openingTitle: 'Tiền mặt đầu kỳ',
      openingNote:
        'Số tiền mặt trạm giữ vào đầu ngày này. Các ca từ ngày này trở đi tự tính: tồn cuối ngày ca trước là tiền đầu ngày ca sau.',
      amount: 'Số tiền',
      effectiveDate: 'Từ ngày',
      saved: 'Đã lưu tiền mặt đầu kỳ',
      invalidAmount: 'Số tiền phải là số nguyên không âm.',
      transfers: 'Chuyển khoản trong ca',
    },
    // A ca is chốt'd around 15:00 but its ngày runs to midnight, so an evening duyệt
    // joins it afterwards and the MISA file already downloaded no longer matches.
    lateDebtApproval: 'Có bán nợ duyệt sau khi chốt — cần xuất lại MISA.',
    empty: 'Chưa có ca nào.',
    // How many ca the Chốt ca list holds across all its pages, so the page on screen
    // never has to stand for the whole list.
    total: (count: number) => `${count} ca`,
    // More than one trạng thái ticked, where naming them all would not fit on a chip.
    statusCount: (count: number) => `${count} trạng thái`,
    // Dropping the trạng thái half of the bộ lọc and leaving the ngày, from its chip.
    clearStatuses: 'Bỏ lọc theo trạng thái',
    // An empty filtered list, which is the filter matching nothing and never the trạm
    // holding no ca — a ca is never removed from this list once it exists.
    emptyFiltered: 'Không có ca nào khớp bộ lọc.',
    noReadings: 'Chưa có số liệu cho ca này.',
    viewDetail: 'Xem / Duyệt',
    debtsSectionTitle: 'Bán nợ trong ca',
    debtsEmpty: 'Không có công nợ trong ca này',
    debtId: 'Mã KH / Biển số',
    debtCustomer: 'Mã MISA',
    // Khách chưa có mã MISA: bảng chốt ca đọc khách theo mã, nên hiện tên kèm cờ này.
    noMisaCode: 'Chưa có mã MISA',
    debtFuel: 'Nhiên liệu',
    debtLiters: 'Số lít',
    // Số tiền ghi nợ của lượt: thành tiền kế toán gõ nếu có, không thì lít × đơn giá.
    debtAmount: 'Số tiền',
    debtEdit: 'Sửa',
    sumTotal: 'Tổng',
    debtPhotos: 'Ảnh',
    // Cột Ghi chú của bảng trụ, như cột Ghi chú trên phiếu chốt ca Excel: kế toán gõ tự do,
    // không đổi số liệu nào nên vẫn sửa được sau khi chốt ca.
    note: 'Ghi chú',
    noteSaved: 'Đã lưu ghi chú',
    // Giá bán lẻ vùng của trạm áp dụng cho ngày của ca, ở đầu phiếu như bản Excel.
    retailPrices: (area: string) => `Giá bán lẻ ${area}`,
    // Các khối của phiếu chốt ca, dùng làm tiêu đề và thanh chuyển nhanh giữa các khối.
    sections: {
      pumps: 'Trụ bơm',
      stock: 'Tồn kho',
      debtSales: 'Bán nợ',
      cashEntries: 'Thu chi',
      debtLedger: 'Công nợ',
      cashBalance: 'Tồn tiền mặt',
    },
    // Dải số tổng ở đầu phiếu, đọc được ngay không cần cuộn.
    summary: {
      sales: 'Tổng tiền bán',
      debtSales: 'Bán nợ',
      receipts: 'Tổng thu',
      payments: 'Tổng chi',
      closingCash: 'Tồn cuối ngày',
    },
    // Khối Tồn kho: số đo hầm trước và trong ngày của ca quy ra lít theo barem, và sổ
    // sách từng nhiên liệu của ngày đó đặt cạnh số lít thực trong hầm.
    stock: {
      title: 'Tồn kho',
      openTab: 'Mở Quản lý kho',
      tanksTitle: 'Tồn kho theo barem',
      tank: 'Hầm',
      fuel: 'Hàng',
      beforeMm: 'Trước (mm)',
      afterMm: 'Sau (mm)',
      liters: 'Quy đổi (lít)',
      noTanks: 'Trạm chưa có hầm nào.',
      booksTitle: 'Tồn kho theo nhiên liệu',
      opening: 'Tồn đầu SS',
      imported: 'Nhập SS',
      sold: 'Xuất SS',
      adjusted: '± Điều chỉnh',
      closing: 'Tồn cuối SS',
      barem: 'Barem',
      variance: 'Chênh lệch',
      // Lượng bán chỉ vào sổ sách khi chốt ca, nên ca đang mở cộng tạm lượng bán của
      // chính ca này để Tồn cuối SS đọc như sau khi chốt.
      provisional: 'Tạm tính — gồm lượng bán của ca chưa chốt',
      beforeOpening: 'Trước ngày đầu kỳ',
      noFuels: 'Trạm chưa có nhiên liệu nào.',
      loading: 'Đang tải tồn kho…',
    },
    // Khối Công nợ: sổ công nợ từng khách trong ngày của ca, chỉ khách có số khác 0.
    debtLedger: {
      title: 'Công nợ khách hàng',
      openTab: 'Mở Quản lý công nợ',
      customer: 'Mã MISA',
      opening: 'Nợ đầu ngày',
      // Bán nợ cộng tạm ứng/chi ghi nợ trong ngày.
      charged: 'Phát sinh',
      paid: 'Thanh toán',
      closing: 'Nợ còn lại',
      empty: 'Không có khách nào có công nợ trong ngày này.',
      loading: 'Đang tải công nợ…',
    },
    // Bảng thu chi kế toán tự nhập cho ca; vẫn sửa được sau khi chốt ca. Dòng Thu có chọn
    // khách hàng là khách trả nợ trong sổ công nợ.
    cashEntries: {
      title: 'Thu chi tiền mặt - Khách CK',
      content: 'Nội dung',
      counterparty: 'Đối tượng',
      receipt: 'Thu',
      payment: 'Chi',
      transfer: 'Chuyển khoản',
      total: 'Tổng',
      addRow: 'Thêm dòng',
      removeRow: 'Xóa dòng',
      save: 'Lưu',
      saved: 'Đã lưu thu chi',
      empty: 'Chưa có thu chi cho ca này.',
      // Chỉ nhận số đồng nguyên, có thể ngăn cách hàng nghìn bằng dấu chấm hoặc phẩy.
      invalidAmount:
        'Thu / Chi / Chuyển khoản phải là số tiền nguyên, ví dụ 20355520 hoặc 20.355.520',
      // Đối tượng: chọn khách hàng, hoặc gõ tên khi bên kia không phải khách (ngân hàng…).
      pickCounterparty: 'Chọn mã MISA hoặc gõ tên',
      useTyped: (text: string) => `Ghi “${text}” (không phải khách hàng)`,
      clearCounterparty: 'Bỏ chọn',
      unknownCustomer: 'Khách hàng đã chọn không còn tồn tại, hãy chọn lại.',
      otherStationCustomer: 'Khách hàng đã chọn thuộc trạm khác — chỉ chọn khách của trạm này.',
      debtHint:
        'Dòng Thu có chọn khách hàng được ghi là khách trả nợ. Dòng Chi có chọn đối tượng và tích Ghi nợ (vd tạm ứng) được ghi là đối tượng đó nợ thêm. Chuyển khoản trong ca được trừ vào tồn tiền mặt; tích Trả nợ cũ thì chỉ trừ công nợ của khách, không trừ tồn tiền mặt.',
      chargesDebt: 'Ghi nợ',
      chargesDebtTitle:
        'Tích khi khoản Chi này là tiền đối tượng phải trả lại (vd nhân viên tạm ứng) — ghi vào sổ công nợ của họ.',
      repaysDebt: 'Trả nợ cũ',
      repaysDebtTitle:
        'Tích khi khoản chuyển khoản này là khách trả nợ cũ: trừ vào công nợ của khách đã chọn, không trừ tồn tiền mặt. Không tích = chuyển khoản trả tiền đổ xăng trong ca, trừ vào tồn tiền mặt.',
      repaysDebtNeedsCustomer:
        'Dòng chuyển khoản tích Trả nợ cũ phải chọn khách hàng trong danh sách Đối tượng.',
    },
  },

  // Ảnh trên ca mà AI không đặt được vào trụ nào — kế toán gán tay.
  unmatchedPhotos: {
    title: 'Ảnh chưa ghép trụ',
    description:
      'AI không nhận ra trụ hoặc đồng hồ trong các ảnh này. Chọn trụ và loại đồng hồ rồi bấm Gán vào trụ — số sẽ được đọc lại vào đúng ô.',
    receivedAt: 'Nhận lúc',
    aiSaw: 'AI thấy',
    aiNotes: 'Ghi chú AI',
    pickDispenser: 'Chọn trụ',
    pickSlot: 'Loại đồng hồ',
    assign: 'Gán vào trụ',
    unread: 'Chưa đọc được',
    assigned: 'Đã gán ảnh vào trụ và đọc lại số.',
    notAssignable: 'Ảnh này không thuộc ca nào hoặc không còn file gốc.',
    slotMissing: 'Trụ này không có loại đồng hồ đã chọn.',
    reason: {
      debt_unreconciled:
        'Ảnh gửi kèm bán nợ nhưng không phải ảnh xe, cũng không phải màn hình bán lẻ có đủ số tiền, số lít và đơn giá khớp nhau.',
      dip_without_value:
        'Trông giống ảnh đo bồn nhưng không thấy số đo. Có thể là ảnh trụ bị che mất tên trụ.',
      extraction_failed:
        'Không đọc được ảnh này (ảnh mờ hoặc lỗi tạm thời). Gán vào trụ để đọc lại.',
    },
    // Lời giải thích cho người dùng khi ảnh không có lý do riêng — theo loại ảnh AI nhận ra.
    hint: {
      electronic_meter:
        'Ảnh đồng hồ điện tử nhưng chưa biết của trụ nào (không đọc được tên trụ, hoặc trụ đó đã được duyệt).',
      mechanical_meter:
        'Ảnh đồng hồ cơ nhưng chưa biết của trụ nào (không đọc được tên trụ, hoặc trụ đó đã được duyệt).',
      debt_meter:
        'Ảnh màn hình số tiền của một lần bơm, không phải số chốt ca. Nếu đây là ảnh số chốt của trụ, hãy gán vào trụ.',
      vehicle: 'Ảnh xe hoặc can, không có số đồng hồ.',
      tank_dip: 'Ảnh đo bồn, không phải ảnh đồng hồ trụ.',
      label_only: 'Ảnh chỉ có tên trụ, không thấy số đồng hồ.',
      not_relevant: 'Không thấy trụ hay đồng hồ nào trong ảnh.',
    },
    routerType: {
      electronic_meter: 'Đồng hồ điện tử',
      mechanical_meter: 'Đồng hồ cơ',
      debt_meter: 'Màn hình bán lẻ',
      vehicle: 'Xe / can',
      tank_dip: 'Đo bồn',
      label_only: 'Chỉ có nhãn',
      not_relevant: 'Không liên quan',
    },
  },

  photoFix: {
    detach: 'Gỡ ảnh khỏi trụ',
    detachTitle: 'Gỡ ảnh khỏi trụ này?',
    detachBody:
      'Nếu ảnh này giữ ô số, ô số sẽ trống và các ảnh kiểm tra cùng đồng hồ chuyển về Ảnh chưa gán trụ. Bạn có thể Gán vào đúng trụ hoặc Xoá ảnh.',
    detached: 'Đã gỡ ảnh khỏi trụ.',
    notMatched: 'Ảnh này không còn được gán vào số liệu của trụ.',
    delete: 'Xoá ảnh',
    deleteTitle: 'Xoá vĩnh viễn ảnh này?',
    deleteBody: 'Ảnh và file gốc sẽ bị xoá, không thể khôi phục.',
    deleted: 'Đã xoá ảnh.',
    notUnmatched:
      'Chỉ được xoá ảnh chốt ca chưa gán trụ; ảnh đã dùng trong số liệu, công nợ hoặc đo bồn phải gỡ khỏi bản ghi trước.',
  },

  upload: {
    title: 'Tải ảnh',
    subtitle: 'Ảnh chốt ca, công nợ, đo bồn — AI đọc số rồi chờ duyệt',
    station: 'Trạm',
    selectStation: 'Chọn trạm',
    day: 'Ngày',
    noStations: 'Bạn chưa phụ trách trạm nào nên chưa tải ảnh được.',
    pickStation: 'Chọn trạm trước khi gửi.',
    sections: {
      shift: {
        title: 'Chốt ca',
        hint: 'Ảnh đồng hồ điện tử và đồng hồ cơ của từng trụ. Ảnh có nhãn trạm khác tự vào đúng trạm đó.',
      },
      debt: {
        title: 'Công nợ',
        hint: 'Mỗi lượt xe 2 ảnh: biển số xe + màn hình trụ. Ảnh 1–2 là lượt 1, ảnh 3–4 là lượt 2… Trong một cặp, thứ tự không quan trọng.',
      },
      dip: { title: 'Đo bồn', hint: 'Ảnh que đo / đồng hồ đo của từng hầm.' },
    },
    dropHint: 'Kéo thả ảnh vào đây hoặc bấm để chọn — chọn được nhiều ảnh',
    noteLabel: 'Tin nhắn',
    notePlaceholder: 'Ghi chú cho lần gửi này (vd: ca tối, anh Tuấn gửi)',
    singles: 'Không có ảnh xe (khách mang can) — mỗi ảnh là 1 lượt',
    visit: (n: number) => `Lượt ${n}`,
    missingHalf: 'Thiếu 1 ảnh',
    oddPair:
      'Công nợ cần số ảnh chẵn — mỗi lượt 2 ảnh. Thêm hoặc bỏ 1 ảnh, hoặc đánh dấu "Không có ảnh xe".',
    swapHint: 'Ghép nhầm? Bấm 1 ảnh rồi bấm ảnh khác để đổi chỗ.',
    remove: 'Bỏ ảnh',
    sendPhotos: (n: number) => `Gửi ${n} ảnh`,
    sendVisits: (n: number) => `Gửi ${n} lượt xe`,
    sending: (done: number, total: number) => `Đang gửi ${done}/${total}…`,
    sent: (n: number) => `Đã gửi ${n} ảnh — kết quả AI đọc nằm trong Cần duyệt.`,
    someFailed: (n: number) => `${n} ảnh chưa gửi được — đã giữ lại, bấm Gửi để thử lại.`,
    tooMany: (max: number) => `Mỗi phần tối đa ${max} ảnh một lần.`,
    unreadable: 'Không đọc được ảnh này — hãy chọn ảnh JPG hoặc PNG.',
    tooLarge: 'Ảnh này vẫn quá nặng sau khi nén — hãy chụp lại hoặc chọn ảnh khác.',
    badDay: 'Ngày không hợp lệ — không chọn ngày trong tương lai.',
    shiftClosed: 'Ca này đã chốt — quản trị viên cần Mở lại ca trước khi tải ảnh chốt ca.',
  },

  review: {
    shiftsTitle: 'Duyệt chốt ca',
    debtsTitle: 'Duyệt lượt xe',
    empty: 'Không có mục nào cần duyệt.',
    station: 'Trạm',
    approved: 'Đã duyệt chỉ số.',
    rejected: 'Đã từ chối chỉ số.',
    // Duyệt past a confirm-gated anomaly: the dialog names what the photo should be
    // checked against before the number is signed off.
    confirmTitle: 'Kiểm tra lại trước khi duyệt',
    confirmBody: (anomalies: string) =>
      `Chỉ số này đang bị cảnh báo: ${anomalies}. Hãy so với ảnh đồng hồ; nếu số đúng, bấm Xác nhận duyệt.`,
    confirmApprove: 'Xác nhận duyệt',
  },

  correction: {
    openingTitle: 'Sửa số đầu',
    closingTitle: 'Sửa số cuối',
    adminOnly: 'Chỉ admin',
    closingLocked: 'Ca đã chốt — quản trị viên cần Mở lại ca',
    decisionLocked: 'Đã duyệt/từ chối — chỉ quản trị viên được sửa',
    openingElectronicLabel: 'Chỉ số đầu ca — điện tử',
    closingElectronicLabel: 'Chỉ số cuối ca — điện tử',
    openingMechanicalLabel: 'Chỉ số đầu ca — cơ',
    closingMechanicalLabel: 'Chỉ số cuối ca — cơ',
    original: 'Số AI gốc',
    saved: 'Đã cập nhật chỉ số',
    aiRead: 'AI đọc',
  },

  inventory: {
    // Thêm phát sinh dialog's title — kept apart from the Quản lý kho tab name.
    movementTitle: 'Hàng tồn',
    fuelType: 'Nhiên liệu',
    // Label of the Nhập / Bán / Kiểm kê / Điều chỉnh picker in the Thêm dialog.
    movementKind: 'Loại phát sinh',
    estimated: 'Tồn sổ sách',
    physical: 'Tồn thực',
    variance: 'Chênh lệch',
    threshold: 'Ngưỡng',
    low: 'Tồn thấp',
    empty: 'Chưa có dữ liệu tồn kho.',
    tankDips: 'Đo hầm (barem)',
    tank: 'Hầm',
    dipValue: 'Số đo',
    dipCorrected: 'Đã cập nhật số đo bồn.',
    dipUnread: 'Chưa đọc được số đo',
    enterDipValue: 'Nhập số đo',
    baremRecomputing: 'Đang tính lại lít barem',
    dipNeedsValue: 'Nhập số đo trước khi duyệt.',
    tankCorrected: 'Đã cập nhật hầm.',
    invalidDipValue: 'Số đo không hợp lệ.',
    // Refused because this trạm has no such hầm — the twin of notStationFuel for
    // the other half of a hầm plate.
    notStationTank: (tank: string) => `Trạm này không có ${tank}.`,
    dipDelta: 'So với lần trước',
    measuredAt: 'Đo lúc',
    noDips: 'Chưa có lần đo hầm nào.',
    // A filtered history that matched nothing says so: "Chưa có lần đo hầm nào." would read
    // as nobody ever having measured this trạm, which is wrong and alarming when the truth
    // is only that the bộ lọc is too narrow.
    noDipsFiltered: 'Không có lần đo hầm nào khớp bộ lọc.',
    importedToday: 'Nhập hôm nay',
    soldToday: 'Bán hôm nay',
    soldShared: (tanks: string) => `chung ${tanks}`,
    // Hàng tồn 2 phần: lý thuyết (movements) vs thực tế (đo bồn qua Barem)
    theoreticalTitle: 'Tồn sổ sách (nhập − bán)',
    theoreticalNote:
      'Tự cộng khi nhập hàng, tự trừ theo đồng hồ điện tử khi chốt ca — đúng đến ca đã chốt gần nhất, ca đang mở chưa trừ.',
    actualTitle: 'Tồn thực tế (đo bồn)',
    actualLiters: 'Quy ra lít (barem)',
    compareTitle: 'Đối chiếu sổ sách − thực tế',
    theoretical: 'Sổ sách',
    actual: 'Thực tế',
    diffIncomplete: 'Thiếu số đo hầm — chưa so được',
    baremSheetFailed: 'Không đọc được trang tính barem — cột "Quy ra lít" tạm trống.',
    // Sổ sách neo theo số đầu kỳ Trường Thịnh cấp (admin-only)
    openingTitle: 'Số đầu kỳ',
    openingEdit: 'Sửa đầu kỳ',
    openingLiters: 'Đầu kỳ (lít)',
    openingDate: 'Ngày hiệu lực',
    openingSaved: 'Đã lưu số đầu kỳ',
    openingNote:
      'Số đầu kỳ do Trường Thịnh cấp — chỉ quản trị viên sửa được. Đổi đầu kỳ là neo lại toàn bộ sổ sách từ ngày hiệu lực.',
    noOpening: 'Chưa có số đầu kỳ',
    bookImported: 'Nhập vào',
    bookSold: 'Xuất ra',
    bookAdjusted: 'Điều chỉnh',
    bookStock: 'Tồn sổ sách',
    bookSoldNote: 'Xuất ra = tổng bán theo chốt ca (đã bao gồm công nợ).',
    date: 'Ngày',
    dayOpening: 'Tồn đầu ngày',
    dayClosing: 'Tồn cuối ngày',
    // An empty filtered sổ sách, which is the filter matching nothing and never the
    // trạm holding no hàng — that case is `empty`, and reads quite differently. The
    // nhiên liệu half of this bộ lọc shares `allFuels` / `fuelCount` / `clearFuelFilter`
    // with Lịch sử đo bồn below: same criterion, same page, same words.
    ledgerEmptyFiltered: 'Không có ngày nào khớp bộ lọc.',
    manualMovements: 'Phát sinh nhập tay',
    movementSaved: 'Đã cập nhật phát sinh kho.',
    movementDeleted: 'Đã xóa phát sinh kho.',
    movementConfirmDelete: 'Xóa phát sinh nhập tay này? Tồn kho sẽ được cập nhật.',
    manualOnly: 'Chỉ được sửa hoặc xóa phát sinh nhập tay.',
    quantity: 'Số lượng (lít)',
    note: 'Ghi chú',
    invalidQuantity: 'Vui lòng nhập số lượng hợp lệ.',
    missingDate: 'Vui lòng chọn ngày.',
    photo: 'Ảnh',
    // Duyệt / từ chối số đo bồn — nhãn trạng thái dùng chung vi.reviewStatus.
    status: 'Trạng thái',
    dipApproved: 'Đã duyệt số đo bồn.',
    dipRejected: 'Đã từ chối số đo bồn.',
    deleteDip: 'Xoá',
    deleteDipTitle: 'Xoá lần đo bồn này?',
    deleteDipBody: 'Xoá vĩnh viễn lần đo này và ảnh của nó. Lần đo sau sẽ so với lần đo trước đó.',
    dipDeleted: 'Đã xoá lần đo bồn.',
    dipChangedSinceOpen: 'Lần đo đã thay đổi. Tải lại trang và thử lại.',
    // Sub-tabs of the Hàng tồn page — the histories grow daily, so each gets
    // its own tab with pagination instead of one ever-longer page.
    tabOverview: 'Tổng quan',
    tabLedger: 'Sổ sách theo ngày',
    tabDips: 'Đo bồn',
    tabImports: 'Nhập hàng',
    // Bộ lọc của Lịch sử đo bồn. Each criterion needs the same four things: its name, what
    // "tất cả" reads as, how several of them read at once, and how to drop it from a chip.
    // Nhãn trạng thái are vi.reviewStatus's — the same ones the badge in the row shows.
    dipMeasuredDate: 'Ngày đo',
    allTanks: 'Tất cả hầm',
    allFuels: 'Tất cả nhiên liệu',
    allStatuses: 'Tất cả trạng thái',
    tankCount: (count: number) => `${count} hầm`,
    fuelCount: (count: number) => `${count} nhiên liệu`,
    statusCount: (count: number) => `${count} trạng thái`,
    clearTankFilter: 'Bỏ lọc theo hầm',
    clearFuelFilter: 'Bỏ lọc theo nhiên liệu',
    clearStatusFilter: 'Bỏ lọc theo trạng thái',
  },

  imports: {
    title: 'Nhập hàng',
    addButton: 'Nhập hàng',
    tank: 'Hầm nhận',
    otherTank: 'Hầm khác...',
    otherTankCode: 'Mã hầm',
    litersV15: 'Số lít V15',
    // Nhập hàng list: what the sổ sách booked vs what the hầm measured (Barem).
    bookedLiters: 'Số lượng nhập hàng',
    bookedLitersHint: 'Số lít đưa vào tồn sổ sách (nhập − bán).',
    measuredLiters: 'Số lít thực tế',
    measuredLitersHint:
      'Số lít đo được ở hầm theo Barem (sau nhập − trước nhập). Chỉ để tham khảo và tính chênh lệch.',
    measuredDiff: 'Chênh lệch',
    measuredDiffHint: 'Số lít thực tế − Số lượng nhập hàng.',
    importedAt: 'Ngày giờ nhập',
    supplier: 'Nhà cung cấp',
    invoiceNo: 'Số hóa đơn',
    truckPlate: 'Xe bồn',
    note: 'Ghi chú',
    editAction: 'Sửa phiếu',
    editSaved: 'Đã sửa phiếu nhập',
    editCancelled: 'Phiếu có hầm đã hủy — không thể sửa biên bản.',
    editChanged: 'Phiếu đã thay đổi — tải lại trang rồi thử lại.',
    baremBeforeLiters: 'SL barem trước nhập (lít)',
    measuredNeedsBefore: 'Nhập SL barem trước nhập để sửa số lít thực tế.',
    documents: 'Chứng từ đính kèm',
    none: 'Chưa có phiếu nhập nào.',
    // A filtered list that matched nothing says so: "Chưa có phiếu nhập nào." would
    // read as the trạm never having taken a delivery, which is wrong and alarming
    // when the truth is only that the khoảng ngày is too narrow.
    noneFiltered: 'Không có phiếu nhập nào khớp bộ lọc.',
    exportExcel: 'Xuất Excel',
    canceled: 'Đã hủy',
    cancelAction: 'Hủy phiếu',
    cancelConfirm: 'Hủy phiếu nhập này? Số lít sẽ được trừ lại khỏi tồn kho.',
    // Saving a phiếu dated before a nhiên liệu's số đầu kỳ: the sổ sách counts from
    // đầu kỳ, so the phiếu would not add to tồn sổ sách.
    beforeOpeningConfirm: (fuels: string) =>
      `Ngày nhập trước ngày hiệu lực của số đầu kỳ: ${fuels}. Phiếu này sẽ KHÔNG được cộng vào tồn sổ sách (coi như đã nằm trong số đầu kỳ). Nếu số đầu kỳ chưa gồm chuyến hàng này, hãy nhờ Quản trị viên sửa ngày hiệu lực đầu kỳ. Vẫn lưu phiếu?`,
    saved: 'Đã lưu phiếu nhập',
    selectTank: 'Vui lòng chọn hầm.',
    selectFuel: 'Vui lòng chọn loại nhiên liệu.',
    invalidLiters: 'Vui lòng nhập số lít hợp lệ.',
    selectDate: 'Vui lòng chọn ngày giờ nhập.',
    creator: 'Người nhập',
    // Bộ lọc của Lịch sử nhập hàng. Hầm and nhiên liệu borrow vi.inventory's words — same
    // criterion, same page, same page's other bộ lọc — so only người nhập needs its own.
    allCreators: 'Tất cả người nhập',
    creatorCount: (count: number) => `${count} người nhập`,
    clearCreatorFilter: 'Bỏ lọc theo người nhập',
    // Biên bản giao nhận wizard
    bienBanTitle: 'Biên bản giao nhận xăng dầu',
    step1: 'Bước 1 — Hình biên bản',
    step2: 'Bước 2 — Rà soát biên bản',
    step3: 'Bước 3 — Tài liệu nhập hàng',
    uploadBienBanHint:
      'Chụp/chọn đủ hình BIÊN BẢN NHẬP HÀNG và PHIẾU XUẤT KHO (bắt buộc cả hai) rồi mới đọc số bằng AI.',
    bienBanFileLabel: 'Biên bản nhập hàng (bắt buộc, được nhiều trang)',
    pxkFileLabel: 'Phiếu xuất kho (bắt buộc)',
    noPxkFiles: 'Vui lòng chọn hình phiếu xuất kho.',
    pxkDocs: 'Phiếu xuất kho',
    readAi: 'Đọc biên bản (AI)',
    reading: 'Đang đọc biên bản...',
    manualEntry: 'Bỏ qua AI, nhập tay',
    readFailed: 'Không đọc được biên bản. Vui lòng thử lại hoặc nhập tay.',
    noBienBanPhotos: 'Vui lòng chọn hình biên bản.',
    checkExtracted: 'Kiểm tra từng ô so với biên bản, sửa chỗ AI đọc chưa đúng rồi mới xác nhận.',
    staffName: 'Nhân viên trạm',
    driverName: 'Bên vận chuyển (tài xế)',
    productsTitle: 'Hàng nhập',
    productLabel: 'Tên hàng',
    warehouse: 'Kho xuất hàng',
    productQuantity: 'Số lượng nhập (lít)',
    exportSlipNo: 'Số phiếu xuất kho',
    sealNo: 'Số niêm chì & tình trạng',
    addProduct: 'Thêm mặt hàng',
    removeColumn: 'Xóa cột',
    compartmentsTitle: 'a. Ngăn xe bồn',
    compartment: 'Ngăn',
    compartmentLiters: 'Số lượng (lít)',
    valvePosition: 'Vị trí lưỡi gà',
    compensationLiters: 'Số lít bơm bù',
    truckTemp: 'Nhiệt độ trên xe (°C)',
    vehicleCheckTitle: 'b. Kiểm tra phương tiện',
    vehicleCheck: 'Tình trạng hàng hóa (nước, cặn)',
    tanksTitle: 'c. Kiểm tra hầm, bồn tại trạm',
    before: 'Trước nhập',
    after: 'Sau nhập',
    tankTemp: 'Nhiệt độ',
    heightMm: 'Cao (mm)',
    bookLiters: 'SL sổ sách',
    baremLiters: 'SL barem',
    importedLiters: 'Nhập vào sổ (lít)',
    // Số lít vào sổ sách do kế toán gõ; barem và phiếu giao chỉ để tham khảo.
    baremIntake: 'Barem',
    bookLitersRequired: (tank: string) => `Nhập số lít vào sổ cho ${tank} (mục c).`,
    // SL barem comes from Trường Thịnh's Barem, not from the paper
    baremOutOfRange: 'Ngoài phạm vi barem',
    baremMissingPoint: 'Không có barem cho chiều cao này',
    baremUnknownTank: 'Chưa có barem cho hầm này',
    baremOnPaper: 'Giấy ghi',
    baremTankFell: 'Mức hầm giảm',
    baremResolving: 'Đang tra barem...',
    // The trang tính is named because the fix belongs to the admin, not to this
    // Hầm — and nothing here suggests waiting it out (ADR 0005).
    baremLookupFailed: 'Không đọc được trang tính barem — nhập tay và báo quản trị viên',
    // Why a row on the biên bản could not be bound to a Hầm (ADR 0004). Unbound
    // is not an error: the biên bản still saves, the row simply gets no Barem
    // lookup and no phiếu nhập.
    bindingDuplicateNumber: 'Số hầm trùng trên biên bản',
    bindingRosterMismatch: 'Nhiên liệu / dung tích không khớp cấu hình hầm',
    bindingUnidentified: 'Không xác định được hầm',
    // The one refusal in this flow that blocks (ADR 0006). Every other check
    // says "we could not work something out" and lets the biên bản save; this
    // one says the paper belongs to another Trạm, and booking it here would put
    // that Trạm's litres into these hầm.
    stationMismatchTitle: 'Biên bản này không phải của trạm này',
    stationMismatchPaper: 'Giấy ghi',
    stationMismatchCurrent: 'Đang nhập cho',
    stationMismatchRead: 'AI đọc được ở đầu tờ',
    stationMismatchHint:
      'Chọn lại hình biên bản, hoặc mở trang Tồn kho của đúng trạm đó để nhập biên bản này.',
    stationMismatchError: 'Biên bản của trạm khác — không lưu được ở trạm này.',
    deliveryNote: 'Phiếu giao',
    pumpsTitle: 'd. Tình trạng trụ bơm',
    pump: 'Trụ',
    totalElectronic: 'Total điện tử',
    totalMechanical: 'Total cơ',
    pumpDiff: 'Chênh lệch',
    addPump: 'Thêm trụ',
    // Shown on the Hầm's row in (c), not in (d): a Trụ that moved was drawing
    // fuel out of that Hầm while its height was being measured, so the measured
    // intake there is suspect. A cue for the reviewer — it never blocks lưu.
    // Reads "Trụ 2 chạy 12 L trong lúc nhập — số đo hầm này có thể sai".
    pumpMoved: 'chạy',
    pumpTaintsTank: 'trong lúc nhập — số đo hầm này có thể sai',
    noteTitle: 'e. Ghi chú',
    confirmSave: 'Xác nhận & lưu phiếu',
    back: 'Quay lại',
    noTankLiters: 'Nhập số lít vào ít nhất một hầm (mục c).',
    receiptSaved: 'Đã lưu phiếu nhập từ biên bản.',
    relatedHint:
      'Tải lên tất cả tài liệu nhập hàng (hóa đơn, phiếu xuất kho, niêm chì, đồng hồ xe bồn, đo que...) để đối chiếu với biên bản về sau.',
    upload: 'Tải lên',
    uploading: 'Đang tải lên...',
    relatedSaved: 'Đã lưu tài liệu nhập hàng.',
    docsFailed: (n: number) =>
      `${n} tài liệu chưa tải lên được — mở biên bản và bấm "Tải thêm tài liệu" để tải lại.`,
    skipRelated: 'Để sau',
    done: 'Hoàn tất',
    // Receipt detail (trang xem lại biên bản)
    viewReceipt: 'Biên bản',
    bienBanPhotos: 'Hình biên bản',
    relatedDocs: 'Tài liệu nhập hàng',
    noDocs: 'Chưa có tài liệu nào.',
    addDocs: 'Tải thêm tài liệu',
    selectDocs: 'Vui lòng chọn tài liệu.',
    docsCompareHint: 'Đối chiếu các tài liệu này với biên bản để kiểm tra số liệu.',
    childImports: 'Phiếu nhập đã sinh',
    goodsTitle: 'Hàng nhập',
    savedAt: 'Lưu lúc',
  },

  documents: {
    title: 'Giấy tờ',
    name: 'Tên giấy tờ',
    type: 'Loại giấy tờ',
    expiry: 'Hết hạn',
    authority: 'Cơ quan cấp',
    empty: 'Chưa có giấy tờ nào.',
    emptyFiltered: 'Không có giấy tờ nào khớp bộ lọc.',
    signedDate: 'Ngày ký',
    scan: 'File scan',
    view: 'Xem',
    term: 'Thời hạn',
    termUnset: 'Chưa chọn',
    termAutoHint: 'Hết hạn tự tính từ ngày ký + thời hạn; vẫn sửa tay được.',
    warnDays: 'Báo trước (ngày)',
    warnDaysInvalid: 'Số ngày báo trước phải là số nguyên từ 0 trở lên.',
    original: 'Bản chính',
    originalYes: 'Có',
    originalNo: 'Không',
    originalUnknown: 'Chưa rõ',
    folder: 'Tập hồ sơ',
    missingName: 'Vui lòng nhập tên giấy tờ.',
    requirementTitle: 'Yêu cầu giấy tờ',
    requirementEdit: 'Sửa yêu cầu',
    requirementPlaceholder: 'Ví dụ: giấy tờ từ 1-10 phải có bản scan, gia hạn trước 30 ngày...',
    requirementSaved: 'Đã lưu yêu cầu giấy tờ',
    requirementEmpty: 'Chưa có yêu cầu nào — quản trị viên bấm "Sửa yêu cầu" để nhập.',
    notes: 'Ghi chú',
    saved: 'Đã cập nhật giấy tờ.',
    deleted: 'Đã xóa giấy tờ.',
    confirmDelete: 'Xóa giấy tờ này và bản scan đính kèm?',
    searchPlaceholder: 'Tìm theo tên, ghi chú, tập hồ sơ…',
    count: (shown: number, total: number) =>
      shown === total ? `${total} giấy tờ` : `${shown} / ${total} giấy tờ`,
    // Danh sách loại giấy tờ, kept by the quản trị viên.
    types: 'Loại giấy tờ',
    typesTitle: 'Danh sách loại giấy tờ',
    typesHint: 'Loại đang có giấy tờ dùng thì chỉ đổi tên được, không xóa được.',
    newType: 'Tên loại mới',
    typeInUse: (n: number) => `${n} giấy tờ`,
    typeSaved: 'Đã lưu loại giấy tờ.',
    typeDeleted: 'Đã xóa loại giấy tờ.',
    typeMissing: 'Vui lòng nhập tên loại.',
    typeDuplicate: 'Đã có loại này.',
    typeStillUsed: 'Loại này đang có giấy tờ dùng, không xóa được.',
    unknownType: 'Loại giấy tờ không hợp lệ.',
  },

  debts: {
    title: 'Công nợ',
    customer: 'Khách hàng',
    balance: 'Dư nợ',
    plate: 'Biển số',
    liters: 'Số lít',
    unitPrice: 'Đơn giá',
    amount: 'Thành tiền',
    payment: 'Thanh toán',
    visits: 'Lượt xe',
    misaCode: 'Mã MISA',
    fuelType: 'Nhiên liệu',
    empty: 'Chưa có công nợ.',
    // One box for the three columns worth searching: whoever is looking has exactly
    // one of them to hand and shouldn't have to say which kind it is first.
    searchPlaceholder: 'Tìm khách hàng, biển số, mã MISA…',
    // Most khách hàng sit at 0 đ, so collecting starts by hiding them.
    onlyOwing: 'Chỉ khách còn nợ',
    clearSearch: 'Bỏ tìm kiếm',
    clearOwing: 'Bỏ lọc còn nợ',
    // A filter that matched nothing, as opposed to a trạm with no khách hàng at all.
    emptyFiltered: 'Không có khách hàng nào khớp bộ lọc.',
    // Sổ công nợ of one khách hàng: every charge and payment, balance after each.
    ledgerDate: 'Ngày',
    ledgerDetail: 'Nội dung',
    ledgerSale: 'Bán nợ',
    ledgerAdvance: 'Tạm ứng/Chi',
    ledgerCharge: 'Nợ',
    ledgerPayment: 'Trả',
    openingBalance: 'Số dư đầu kỳ',
    ledgerEmpty: 'Chưa có giao dịch nào.',
    // A bộ lọc that matched nothing, as opposed to a khách with no giao dịch at all.
    ledgerEmptyFiltered: 'Không có giao dịch nào khớp bộ lọc.',
    // The opening row once Từ ngày is set: the true Dư nợ carried into the range.
    balanceBefore: (date: string) => `Dư nợ trước ${date}`,
    // Bộ lọc of the sổ công nợ: loại giao dịch and biển số, beside ngày.
    txType: 'Loại giao dịch',
    allTxTypes: 'Tất cả giao dịch',
    txTypeCount: (n: number) => `${n} loại giao dịch`,
    clearTxTypeFilter: 'Bỏ lọc theo loại giao dịch',
    allPlates: 'Tất cả biển số',
    plateCount: (n: number) => `${n} biển số`,
    clearPlateFilter: 'Bỏ lọc theo biển số',
    // Nợ đầu kỳ: admin sets it once, when the trạm starts using the app.
    openingEdit: 'Nợ đầu kỳ',
    openingTitle: (name: string) => `Nợ đầu kỳ — ${name}`,
    openingAmount: 'Số nợ đầu kỳ (đ)',
    openingDate: 'Tính từ ngày',
    openingNote:
      'Số khách còn nợ vào đầu ngày này. Sổ công nợ tính tiếp từ ngày này; giao dịch trước ngày này đã nằm trong số đầu kỳ.',
    openingSaved: 'Đã lưu nợ đầu kỳ',
    openingInvalid: 'Nợ đầu kỳ phải là số tiền nguyên.',
    openingFuture: 'Ngày đầu kỳ không được sau hôm nay.',
    // Sổ công nợ theo ngày, like chốt ca.
    dayLabel: 'Ngày',
    today: 'Hôm nay',
    openingOfDay: 'Nợ đầu ngày',
    chargedOfDay: '+ Bán nợ',
    advancedOfDay: '+ Tạm ứng/Chi',
    paidOfDay: '− Thu',
    closingOfDay: '= Nợ cuối ngày',
    pendingOfDay: 'Chờ duyệt',
    visitsCount: (n: number) => `${n} lượt`,
    total: 'Tổng',
    beforeOpening: 'Trước ngày đầu kỳ',
    dayCashLink: 'Thu chi của ca ngày này →',
    noShift: 'Ngày này chưa có ca — thu nợ được ghi ở bảng Thu chi của ca.',
    openShift: 'Mở ca ngày này',
    openShiftFuture: 'Không mở ca cho ngày chưa tới.',
    unassignedPending: (n: number) => `${n} lượt xe trong ngày chưa gán khách hàng.`,
    goReview: 'Duyệt công nợ →',
    fromCashEntries: (date: string) => `Thu chi ca ${date}`,
  },

  debtReview: {
    title: 'Duyệt công nợ',
    subtitle: 'Đối chiếu ảnh với số AI đọc, gán khách rồi duyệt để ghi nợ.',
    empty: 'Không có lượt xe nào chờ duyệt. 🎉',
    pendingView: 'Chờ duyệt',
    decidedView: 'Đã xử lý',
    stationFilter: 'Lọc theo trạm',
    allStations: 'Tất cả trạm',
    decidedEmpty: 'Không có lượt xe nào đã xử lý trong ngày này.',
    visitDay: 'Ngày bán',
    photoDateMismatch: (photoDay: string, visitDay: string) =>
      `Ngày trên ảnh: ${photoDay} — ghi nhận ngày ${visitDay}`,
    usePhotoDay: (day: string) => `Dùng ngày trên ảnh (${day})`,
    visitDayHint:
      'Đổi ngày bán thì lượt xe chuyển sang ca của ngày đó; nếu đã duyệt, khoản nợ trong sổ công nợ cũng dời theo.',
    dayShiftClosed: (day: string) =>
      `Ca ngày ${day} của trạm đã chốt — Mở lại ca đó trước rồi mới đổi ngày bán.`,
    filterDay: 'Xem ngày',
    changedSinceOpen: 'Lượt xe đã thay đổi. Tải lại trang và thử lại.',
    chargeMissing:
      'Khoản ghi nợ của lượt xe không khớp trạng thái hiện tại. Kiểm tra sổ trước khi thử lại.',
    alreadyRejected: 'Lượt xe này đã bị từ chối.',
    vehiclePhoto: 'Ảnh xe / biển số',
    meterPhoto: 'Ảnh cây xăng',
    noPhoto: 'Không có ảnh',
    displayedAmount: 'Số hiển thị',
    boardPrice: 'Bảng giá',
    amountMatch: 'Khớp',
    amountMismatch: 'Lệch',
    amountManual: 'Nhập tay',
    amountManualToggle: 'Nhập thành tiền bằng tay',
    amountComputed: 'Tự tính',
    amountManualHint: 'Chỉ nhập khi số tiền thực thu khác số tự tính (lít × đơn giá).',
    amountManualInvalid: 'Thành tiền phải là số nguyên dương (đồng).',
    amountManualTooLarge: 'Thành tiền vượt quá mức hợp lý.',
    amountManualNeedsLiters: 'Nhập số lít trước khi sửa thành tiền.',
    needAmount: 'Chưa có thành tiền để ghi nợ.',
    aiRead: 'AI đọc',
    alreadyApproved: 'Lượt xe này đã được duyệt.',
    confidence: 'Tin cậy',
    rejectApprovedBody: 'Khoản ghi nợ của lượt xe này sẽ được xóa khỏi sổ công nợ.',
    assignCustomer: 'Chọn khách hàng',
    searchCustomer: 'Tìm khách…',
    noCustomerFound: 'Không tìm thấy khách',
    unassigned: 'Chưa gán khách',
    autoMatched: 'Tự nhận diện',
    needCustomer: 'Chọn khách hàng trước khi duyệt.',
    rejectConfirmTitle: 'Từ chối lượt xe này?',
    rejectConfirmBody: 'Lượt xe sẽ bị bỏ và không ghi nợ.',
    deleteVisit: 'Xoá lượt',
    deleteVisitTitle: 'Xoá lượt xe này?',
    deleteVisitBody:
      'Xoá vĩnh viễn lượt xe này và 2 ảnh của nó — dùng khi tải nhầm ảnh. Muốn giữ lại để đối chiếu thì bấm Từ chối.',
    deleteVisitApprovedBody:
      'Xoá vĩnh viễn lượt xe này và 2 ảnh của nó. Khoản nợ cũng sẽ bị xoá khỏi sổ công nợ.',
    visitDeleted: 'Đã xoá lượt xe.',
    senderNote: 'Ghi chú của nhân viên',
    addCustomer: 'Thêm khách mới',
    customerName: 'Tên khách hàng',
    customerPhone: 'Số điện thoại',
    knownPlates: 'Biển số xe (cách nhau bằng dấu phẩy)',
    knownPlatesHint: 'VD: 50E-753.17, 51C-123.45 — dùng để tự nhận diện khách từ ảnh',
    customerCreated: 'Đã thêm khách hàng.',
    editCustomer: 'Sửa thông tin khách',
    deleteCustomer: 'Xoá khách',
    deleteCustomerTitle: 'Xoá khách hàng này?',
    deleteCustomerBody:
      'Chỉ xoá được khách chưa có giao dịch, lượt xe hay dòng thu chi nào — dùng khi tạo nhầm hoặc tạo trùng. Nợ đầu kỳ đã nhập cho khách này cũng bị xoá.',
    customerDeleted: 'Đã xoá khách hàng.',
    customerInUse: (tx: number, visits: number, cash: number) =>
      `Không xoá được: khách đã có ${tx} giao dịch, ${visits} lượt xe, ${cash} dòng thu chi. Hãy sửa tên cho đúng thay vì xoá.`,
    customerCode: 'Mã khách hàng',
    customerCodeHint: 'Mã do Trường Thịnh quy định — bắt buộc để xuất MISA (bán lẻ dùng mã "bl").',
    customerCodeRequired: 'Nhập mã khách hàng (Trường Thịnh quy định).',
    missingCode: 'Thiếu mã',
    station: 'Trạm',
    stationChanged: 'Đã chuyển lượt xe sang trạm khác.',
    stationUnknown: 'Chưa xác định trạm',
    needStation: 'Chọn trạm trước khi duyệt.',
    // The fuel ô chọn offers what one trạm sells, so an unidentified trạm has nothing
    // to offer yet — and the reviewer's next move is the trạm, not the nhiên liệu.
    fuelNeedsStation: 'Chọn trạm trước, rồi mới chọn được nhiên liệu.',
    selectStation: 'Chọn trạm…',
    // "Đã duyệt hôm nay" — where a lượt xe went once it left the hàng đợi.
    approvedToday: 'Đã duyệt hôm nay',
    approvedTodayEmpty: 'Chưa duyệt lượt xe nào hôm nay.',
    // The giờ of the lượt xe itself, not of the duyệt — the rows are ordered by the
    // latter, so the column has to say which clock it shows.
    approvedTodayTime: 'Giờ bán',
    approvedTodayShift: 'Ca',
    approvedTodayNoShift: 'Chưa có ca',
  },

  overview: {
    title: 'Trang tổng thể',
    pendingReviews: 'Cần duyệt',
    expiringDocs: 'Giấy tờ sắp hết hạn',
    lowStock: 'Tồn thấp',
    // Every khách's dư nợ summed — there is no payment term, so nothing is "quá hạn".
    totalDebt: 'Tổng dư nợ',
  },

  // The Tổng quan tab of one trạm: what needs doing, how it is selling, what is left in
  // the hầm, who owes, and what moved lately — each linking to the tab that holds it.
  stationOverview: {
    attention: 'Cần xử lý',
    allClear: 'Không còn việc tồn đọng: số liệu, công nợ, đo hầm, ca và giấy tờ đều đã xong.',
    pendingReadings: (n: number) => `${n} số liệu trụ bơm chờ duyệt`,
    pendingVisits: (n: number) => `${n} lượt bán nợ chờ duyệt`,
    pendingDips: (n: number) => `${n} lần đo hầm chờ duyệt`,
    unclosedShifts: (n: number) => `${n} ca của ngày trước chưa chốt`,
    missingDays: (n: number) => `${n} ngày trong 30 ngày qua chưa có ca`,
    // A ca is opened by its first ảnh, so a ngày with none has no số liệu to chốt or export.
    missingDaysHint: 'Chưa ai tải ảnh đồng hồ cho các ngày này.',
    expiredDoc: (name: string, date: string) => `${name} đã hết hạn ngày ${date}`,
    expiringDoc: (name: string, days: number) =>
      days === 0 ? `${name} hết hạn hôm nay` : `${name} còn ${days} ngày là hết hạn`,
    noDocuments: 'Chưa lưu giấy tờ pháp lý nào',
    lowStock: (fuel: string) => `${fuel} đã xuống dưới mức tồn tối thiểu`,
    lowCover: (fuel: string, days: string) => `${fuel} chỉ còn đủ bán khoảng ${days} ngày`,
    negativeStock: (fuel: string) => `Tồn sổ sách ${fuel} đang âm — kiểm tra nhập hàng, đầu kỳ`,
    noOpening: (fuel: string) => `${fuel} chưa có số đầu kỳ — tồn sổ sách đang tính từ 0`,
    more: (n: number) => `+${n} ngày khác`,
    go: 'Xem →',

    latestShift: 'Ca gần nhất',
    noShift: 'Trạm chưa có ca nào.',
    week: '7 ngày qua',
    month: 'Tháng này',
    vsWeek: 'so với 7 ngày trước',
    vsMonth: 'so với cùng kỳ tháng trước',
    noComparison: 'Chưa có số liệu kỳ trước để so',
    liters: (liters: string) => `${liters} lít`,
    unpriced: (liters: string) => `${liters} lít chưa có giá bán lẻ, chưa tính tiền`,
    cash: 'Tồn tiền mặt',
    cashAsOf: (date: string) => `Cuối ca ${date}`,
    cashNoOpening: 'Chưa nhập tiền mặt đầu kỳ',
    cashBeforeOpening: (date: string) => `Ca trước ngày đầu kỳ ${date}`,

    chartTitle: 'Doanh thu 30 ngày',
    chartNoShift: 'không có ca',
    chartEmpty: 'Chưa có ca nào trong 30 ngày qua.',
    chartPeak: (amount: string) => `Cao nhất ${amount}`,

    fuelMixTitle: 'Bán theo nhiên liệu — tháng này',
    fuel: 'Nhiên liệu',
    soldLiters: 'Số lít',
    revenue: 'Doanh thu',
    total: 'Tổng',
    priceToday: 'Giá hôm nay',
    fuelMixEmpty: 'Tháng này chưa bán lít nào.',

    stockTitle: 'Tồn kho sổ sách',
    capacity: (percent: string, capacity: string) => `${percent}% của ${capacity} L sức chứa`,
    dailyRate: (liters: string) => `Bán TB ${liters} L/ngày`,
    cover: (days: string) => `đủ ~${days} ngày`,
    noRate: 'Chưa đủ số liệu bán để ước tính',
    lastImport: (date: string, liters: string) => `Nhập gần nhất ${date} · ${liters} L`,
    noImport: 'Chưa có phiếu nhập',
    stockEmpty: 'Trạm chưa khai báo hầm nào.',

    debtTitle: 'Công nợ',
    owingCount: (n: number) => `${n} khách đang nợ`,
    monthCharged: 'Bán nợ tháng này',
    monthAdvanced: 'Tạm ứng tháng này',
    monthPaid: 'Đã thu tháng này',
    topDebtors: 'Nợ nhiều nhất',
    noDebt: 'Không khách nào đang nợ.',

    recentShifts: 'Ca gần đây',
    recentReceipts: 'Nhập hàng gần đây',
    receiptNo: (no: number) => `Biên bản số ${no}`,
    noReceipts: 'Chưa có biên bản nhập hàng nào.',
    viewAll: 'Xem tất cả →',
  },
} as const

export type Messages = typeof vi

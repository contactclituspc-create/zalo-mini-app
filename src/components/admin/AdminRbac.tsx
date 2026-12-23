import { ShieldCheck } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle } from '@/src/components/shared/Primitives';

const STAFF_LIST = [
  { name: 'Minh Quân', role: 'Admin / Chủ quán', shift: 'Toàn thời gian', phone: '0901 234 567' },
  { name: 'Lan Anh', role: 'Thu ngân', shift: 'Ca sáng (07:00 – 14:00)', phone: '0902 345 678' },
  { name: 'Thảo Vy', role: 'Thu ngân', shift: 'Ca chiều (14:00 – 22:00)', phone: '0903 456 789' },
  { name: 'Gia Bảo', role: 'Pha chế / Bếp', shift: 'Ca sáng (07:00 – 14:00)', phone: '0904 567 890' },
  { name: 'Minh Anh', role: 'Phục vụ bàn', shift: 'Ca chiều (14:00 – 22:00)', phone: '0905 678 901' },
];

export function AdminRbac() {
  const { rbac, toggleRbac, t } = useApp();

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface leading-tight">
            {t('Phân quyền nhân viên')}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-0.5">
            Thiết lập quyền truy cập báo cáo doanh thu, đối soát VietQR và quản lý khuyến mãi
          </p>
        </div>
        <LanguageToggle />
      </header>

      <main className="flex-1 p-6 flex flex-col gap-6">
        <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-light-primary" />
            <h2 className="font-headline text-lg font-bold text-light-on-surface">
              {t('Phân quyền truy cập')}
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                  <th className="py-3 pr-4">{t('Vị trí nhân sự')}</th>
                  <th className="py-3 px-4">{t('Xem doanh thu & Excel')}</th>
                  <th className="py-3 px-4">{t('Xác nhận VietQR')}</th>
                  <th className="py-3 px-4">{t('In phiếu Bếp / Quầy')}</th>
                  <th className="py-3 pl-4">{t('Tạo Voucher & Phân quyền')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-sm">
                {rbac.map((row) => (
                  <tr key={row.id} className="hover:bg-light-surface-container-low/50">
                    <td className="py-3.5 pr-4 text-xs font-semibold text-light-on-surface">
                      {t(row.role)}
                    </td>
                    {(
                      [
                        'viewRevenue',
                        'confirmVietQr',
                        'printKitchen',
                        'manageVoucherRbac',
                      ] as const
                    ).map((field) => (
                      <td key={field} className="py-3.5 px-4">
                        <input
                          type="checkbox"
                          checked={row[field]}
                          onChange={() => toggleRbac(row.id, field)}
                          className="w-4 h-4 rounded accent-light-primary cursor-pointer"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-4">
          <h2 className="font-headline text-lg font-bold text-light-on-surface">
            Danh sách ca trực nhân viên
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                  <th className="py-3 pr-4">Nhân viên</th>
                  <th className="py-3 px-4">{t('Vị trí nhân sự')}</th>
                  <th className="py-3 px-4">Ca làm việc</th>
                  <th className="py-3 pl-4 text-right">Số điện thoại</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-sm">
                {STAFF_LIST.map((s) => (
                  <tr key={s.phone}>
                    <td className="py-3 pr-4 font-medium text-light-on-surface">{s.name}</td>
                    <td className="py-3 px-4 text-light-on-surface-variant">{t(s.role)}</td>
                    <td className="py-3 px-4 text-light-on-surface-variant tabular-nums">{s.shift}</td>
                    <td className="py-3 pl-4 text-right font-mono text-[13px] tabular-nums text-light-on-surface">
                      {s.phone}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}

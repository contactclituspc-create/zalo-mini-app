import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Users, X } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { SafeImage } from '@/src/components/shared/Primitives';
import { ZaloHeader } from '@/src/components/zalo/ZaloShared';
import { STITCH_IMAGES } from '@/src/data/seed';

const FLOOR_TABLES = [
  { id: 'Bàn 01', label: 'Bàn 01', area: 'Trong nhà', seats: '2 chỗ' },
  { id: 'Bàn 02', label: 'Bàn 02', area: 'Trong nhà', seats: '4 chỗ' },
  { id: 'Bàn 03', label: 'Bàn 03', area: 'Sân vườn', seats: '2 chỗ' },
  { id: 'Bàn 04', label: 'Bàn 04', area: 'Sân vườn', seats: '4 chỗ' },
  { id: 'Bàn 05', label: 'Bàn 05', area: 'Ban công', seats: '4 chỗ' },
  { id: 'Bàn 06', label: 'Bàn 06', area: 'Ban công', seats: '6 chỗ' },
];

export function ZaloBooking() {
  const { t, reservations, createReservation } = useApp();
  const [date, setDate] = useState('23/12/2026');
  const [time, setTime] = useState('18:30');
  const [guests, setGuests] = useState('4 người');
  const [selectedTable, setSelectedTable] = useState('Bàn 05');
  const [toast, setToast] = useState<string | null>(null);

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <ZaloHeader title={t('Đặt bàn')} showBack backTo="home" />

      <div className="flex-1 flex flex-col gap-3.5 p-3.5 pb-24">
        {toast && (
          <div
            role="status"
            className="rounded-xl border border-success/30 bg-success/10 px-3 py-2 text-xs font-semibold text-success flex items-center justify-between gap-2"
          >
            <span>{toast}</span>
            <button type="button" onClick={() => setToast(null)}>
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <div className="relative rounded-3xl overflow-hidden aspect-[16/9] border border-light-outline-variant/60">
          <SafeImage
            src={STITCH_IMAGES.cafeInterior}
            alt="Không gian Quán Cafe"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent p-3.5 flex flex-col justify-end">
            <h2 className="font-headline text-base font-semibold text-white">
              {t('Không gian ấm cúng & sân vườn thoáng mát')}
            </h2>
            <p className="text-[11px] text-white/85">
              45 Lê Lợi, Quận 1 • {t('Mở cửa 07:00 – 22:30')}
            </p>
          </div>
        </div>

        <section className="grid grid-cols-3 gap-2">
          <label className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-2.5 flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-on-surface-variant">
              <CalendarDays className="w-3.5 h-3.5 text-light-primary" />
              <span>{t('Ngày')}</span>
            </span>
            <select
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-xs font-semibold text-light-on-surface bg-transparent outline-none"
            >
              <option value="23/12/2026">23/12</option>
              <option value="24/12/2026">24/12</option>
              <option value="25/12/2026">25/12</option>
            </select>
          </label>

          <label className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-2.5 flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-on-surface-variant">
              <Clock className="w-3.5 h-3.5 text-light-primary" />
              <span>{t('Giờ')}</span>
            </span>
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="text-xs font-semibold text-light-on-surface bg-transparent outline-none"
            >
              <option value="09:00">09:00</option>
              <option value="14:00">14:00</option>
              <option value="18:30">18:30</option>
              <option value="20:00">20:00</option>
            </select>
          </label>

          <label className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-2.5 flex flex-col gap-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-light-on-surface-variant">
              <Users className="w-3.5 h-3.5 text-light-primary" />
              <span>{t('Số khách')}</span>
            </span>
            <select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="text-xs font-semibold text-light-on-surface bg-transparent outline-none"
            >
              <option value="2 người">2 {t('khách')}</option>
              <option value="4 người">4 {t('khách')}</option>
              <option value="6 người">6 {t('khách')}</option>
            </select>
          </label>
        </section>

        <section className="flex flex-col gap-2">
          <h3 className="font-headline text-sm font-semibold text-light-on-surface">
            {t('Chọn vị trí bàn')}
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            {FLOOR_TABLES.map((tb) => {
              const active = selectedTable === tb.id;
              return (
                <button
                  key={tb.id}
                  type="button"
                  onClick={() => setSelectedTable(tb.id)}
                  className={`rounded-2xl border p-3 text-left flex items-center justify-between gap-2 transition-all ${
                    active
                      ? 'border-success bg-success/10 ring-1 ring-success'
                      : 'border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/40'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold text-light-on-surface">{tb.label}</p>
                    <p className="text-[11px] text-light-on-surface-variant mt-0.5">
                      {t(tb.area)} • {t(tb.seats)}
                    </p>
                  </div>
                  {active && <CheckCircle2 className="w-4 h-4 text-success shrink-0" />}
                </button>
              );
            })}
          </div>
        </section>

        {reservations.length > 0 && (
          <section className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3 flex flex-col gap-2">
            <h3 className="text-xs font-semibold text-light-on-surface">{t('Lịch đặt gần đây')}</h3>
            {reservations.slice(0, 3).map((r) => (
              <div
                key={r.id}
                className="flex items-center justify-between text-xs border-t border-light-outline-variant/60 pt-2"
              >
                <span className="font-semibold text-light-on-surface">
                  {r.tableName} • {r.guests}
                </span>
                <span className="font-mono tabular-nums text-[11px] text-light-on-surface-variant">
                  {r.date} {r.time}
                </span>
              </div>
            ))}
          </section>
        )}
      </div>

      <div className="sticky bottom-0 z-20 p-3.5 bg-light-surface-container-lowest border-t border-light-outline-variant">
        <button
          type="button"
          onClick={() => {
            createReservation(selectedTable, date, time, guests);
            setToast(`${t('Đặt bàn thành công')} • ${selectedTable} (${date} ${time})`);
            window.setTimeout(() => setToast(null), 3200);
          }}
          className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 text-xs font-semibold hover:opacity-95"
        >
          {t('Đặt bàn ngay')} • {selectedTable}
        </button>
      </div>
    </div>
  );
}

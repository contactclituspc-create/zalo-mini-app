import { useState, type FormEvent } from 'react';
import { CheckCircle2, PlusCircle, RefreshCw } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { formatVnd } from '@/src/data/seed';
import type { DrinkCategory } from '@/src/types/app';
import { LanguageToggle, SafeImage } from '@/src/components/shared/Primitives';

const CATEGORIES: ('all' | DrinkCategory)[] = [
  'all',
  'Cà phê',
  'Trà sữa',
  'Trà trái cây',
  'Nước ép',
];

export function AdminMenu() {
  const { menu, addMenuItem, toggleMenuStock, getMenuLabel, t } = useApp();
  const [selectedCat, setSelectedCat] = useState<'all' | DrinkCategory>('all');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<DrinkCategory>('Cà phê');
  const [priceInput, setPriceInput] = useState('');
  const [description, setDescription] = useState('');
  const [syncZalo, setSyncZalo] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const filtered = selectedCat === 'all' ? menu : menu.filter((m) => m.category === selectedCat);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    const numeric = Number(priceInput.replace(/[^\d]/g, '')) || 45000;
    addMenuItem({
      name: trimmed,
      category,
      priceM: numeric,
      description: description.trim(),
    });
    setToast(
      `Đã thêm "${trimmed}" vào thực đơn${syncZalo ? ' & đồng bộ Zalo Mini App.' : '.'}`
    );
    setName('');
    setPriceInput('');
    setDescription('');
  };

  return (
    <div className="flex-1 flex flex-col min-w-0">
      <header className="bg-light-surface-container-lowest border-b border-light-outline-variant px-6 py-3 flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h1 className="font-headline text-2xl font-bold text-light-on-surface leading-tight">
            {t('Quản lý Thực đơn & Thêm món')}
          </h1>
          <p className="text-sm text-light-on-surface-variant mt-0.5">
            {t('Đồng bộ trực tiếp lên Zalo Mini App gọi món tại bàn và máy POS Thu ngân')}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <LanguageToggle />
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success whitespace-nowrap">
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Đang đồng bộ {menu.length} món</span>
          </span>
        </div>
      </header>

      <main className="flex-1 p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Menu Table */}
        <section
          aria-label="Danh sách món trên thực đơn"
          className="lg:col-span-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
        >
          <div role="tablist" aria-label="Lọc theo danh mục" className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => {
              const count = cat === 'all' ? menu.length : menu.filter((m) => m.category === cat).length;
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCat(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-container-high'
                  }`}
                >
                  {cat === 'all' ? t('Tất cả') : t(cat)} ({count})
                </button>
              );
            })}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-light-outline-variant text-light-on-surface-variant text-xs font-semibold">
                  <th className="py-3 pr-4">{t('Món đồ uống')}</th>
                  <th className="py-3 px-4">{t('Danh mục')}</th>
                  <th className="py-3 px-4 text-right">{t('Giá bán (Size M)')}</th>
                  <th className="py-3 pl-4">{t('Trạng thái')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant text-sm">
                {filtered.map((item) => {
                  const lbl = getMenuLabel(item);
                  return (
                    <tr key={item.id} className="hover:bg-light-surface-container-low/50">
                      <td className="py-3 pr-4">
                        <div className="flex items-center gap-3 min-w-0">
                          <SafeImage
                            src={item.image}
                            alt={lbl.name}
                            className="w-10 h-10 rounded-lg object-cover shrink-0 bg-light-surface-container"
                          />
                          <span className="text-xs font-semibold text-light-on-surface truncate">
                            {lbl.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-light-on-surface-variant whitespace-nowrap">
                        {t(item.category)}
                      </td>
                      <td className="py-3 px-4 text-right text-xs font-semibold text-light-primary tabular-nums whitespace-nowrap">
                        {formatVnd(item.priceM)}
                      </td>
                      <td className="py-3 pl-4 whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => toggleMenuStock(item.id)}
                          className={`text-xs font-semibold transition-opacity hover:opacity-80 ${
                            item.inStock ? 'text-success' : 'text-light-error'
                          }`}
                        >
                          {item.inStock ? t('Còn món') : t('Hết món')}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Add New Menu Item Form */}
        <aside
          aria-label="Thêm món mới vào thực đơn"
          className="lg:col-span-4 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-6 flex flex-col gap-5"
        >
          <div>
            <h2 className="font-headline text-lg font-bold text-light-on-surface">
              {t('Thêm món mới')}
            </h2>
            <p className="text-xs text-light-on-surface-variant mt-0.5">
              {t('Món mới sẽ hiển thị ngay trên Zalo Mini App & POS')}
            </p>
          </div>

          {toast && (
            <div
              role="status"
              className="rounded-xl bg-light-tertiary text-light-on-tertiary px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold"
            >
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{toast}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-light-on-surface">
                {t('Tên món đồ uống')}
              </span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Matcha Latte đá"
                className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
              />
            </label>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface">{t('Danh mục')}</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as DrinkCategory)}
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
                >
                  <option value="Cà phê">{t('Cà phê')}</option>
                  <option value="Trà sữa">{t('Trà sữa')}</option>
                  <option value="Trà trái cây">{t('Trà trái cây')}</option>
                  <option value="Nước ép">{t('Nước ép')}</option>
                </select>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-light-on-surface">
                  {t('Giá Size M (đ)')}
                </span>
                <input
                  type="text"
                  required
                  value={priceInput}
                  onChange={(e) => setPriceInput(e.target.value)}
                  placeholder="45.000đ"
                  className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface tabular-nums"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-light-on-surface">{t('Mô tả ngắn')}</span>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="VD: Bột trà xanh Uji hoà quyện sữa tươi thanh mát."
                className="rounded-xl border border-light-outline-variant bg-light-surface px-3 py-2 text-sm text-light-on-surface"
              />
            </label>

            <label className="flex items-center justify-between gap-3 rounded-xl bg-light-surface-container-low px-3 py-2.5 cursor-pointer">
              <span className="text-xs font-semibold text-light-on-surface">
                {t('Đồng bộ lên Zalo Mini App ngay')}
              </span>
              <input
                type="checkbox"
                checked={syncZalo}
                onChange={(e) => setSyncZalo(e.target.checked)}
                className="w-4 h-4 rounded accent-light-primary"
              />
            </label>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary py-3 px-5 text-sm font-semibold hover:bg-light-primary-container transition-colors"
            >
              <PlusCircle className="w-4 h-4" />
              <span>{t('Thêm món vào thực đơn')}</span>
            </button>
          </form>
        </aside>
      </main>
    </div>
  );
}

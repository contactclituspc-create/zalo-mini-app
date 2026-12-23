import { useState } from 'react';
import { ChevronLeft, Minus, Plus } from 'lucide-react';
import { useApp } from '@/src/context/AppContext';
import { LanguageToggle, SafeImage } from '@/src/components/shared/Primitives';
import { formatVnd, getItemPriceBySize } from '@/src/data/seed';

export function ZaloItemDetail() {
  const { t, menu, selectedDishId, setZaloRoute, addToCart, getMenuLabel } = useApp();

  const dish = menu.find((m) => m.id === selectedDishId) || menu[0];
  const label = getMenuLabel(dish);

  const [size, setSize] = useState<'S' | 'M' | 'L'>('M');
  const [sugar, setSugar] = useState('Vừa đường');
  const [ice, setIce] = useState('Vừa đá');
  const [topping, setTopping] = useState(false);
  const [qty, setQty] = useState(1);

  const unitPrice = getItemPriceBySize(dish.priceM, size) + (topping ? 5000 : 0);
  const total = unitPrice * qty;

  return (
    <div className="flex flex-col min-h-full bg-light-surface">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <SafeImage src={dish.image} alt={label.name} className="w-full h-full object-cover" />
        <div className="absolute top-0 inset-x-0 p-3 flex items-center justify-between gap-2 bg-gradient-to-b from-black/45 to-transparent">
          <button
            type="button"
            aria-label={t('Quay lại')}
            onClick={() => setZaloRoute('qr-order')}
            className="w-9 h-9 rounded-full bg-black/45 text-white flex items-center justify-center backdrop-blur-sm"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <LanguageToggle variant="overlay" />
        </div>
      </div>

      <div className="flex-1 flex flex-col gap-4 p-4 pb-24">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] font-semibold text-light-secondary">{t(dish.category)}</p>
            <h1 className="font-headline text-xl font-semibold text-light-on-surface mt-0.5">
              {label.name}
            </h1>
            <p className="text-xs text-light-on-surface-variant mt-1 leading-relaxed">
              {label.desc}
            </p>
          </div>
          <p className="font-mono text-lg font-semibold tabular-nums text-light-primary shrink-0">
            {formatVnd(unitPrice)}
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-light-on-surface">{t('Chọn kích cỡ')}</h2>
          <div className="grid grid-cols-3 gap-2">
            {(['S', 'M', 'L'] as const).map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSize(sz)}
                className={`rounded-2xl border py-2.5 px-2 text-center transition-colors ${
                  size === sz
                    ? 'border-light-primary bg-light-surface-variant text-light-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface'
                }`}
              >
                <p className="text-xs font-semibold">Size {sz}</p>
                <p className="font-mono text-[11px] tabular-nums opacity-80 mt-0.5">
                  {formatVnd(getItemPriceBySize(dish.priceM, sz))}
                </p>
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-light-on-surface">{t('Mức đường')}</h2>
          <div className="grid grid-cols-3 gap-2">
            {['Không đường', 'Ít đường', 'Vừa đường'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setSugar(opt)}
                className={`rounded-full border py-2 text-xs font-medium ${
                  sugar === opt
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                }`}
              >
                {t(opt)}
              </button>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="text-xs font-semibold text-light-on-surface">{t('Mức đá')}</h2>
          <div className="grid grid-cols-3 gap-2">
            {['Không đá', 'Ít đá', 'Vừa đá'].map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => setIce(opt)}
                className={`rounded-full border py-2 text-xs font-medium ${
                  ice === opt
                    ? 'border-light-primary bg-light-primary text-light-on-primary'
                    : 'border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface-variant'
                }`}
              >
                {t(opt)}
              </button>
            ))}
          </div>
        </section>

        <label className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5 flex items-center justify-between cursor-pointer">
          <span className="flex items-center gap-2.5 text-xs font-semibold text-light-on-surface">
            <input
              type="checkbox"
              checked={topping}
              onChange={(e) => setTopping(e.target.checked)}
              className="w-4 h-4 accent-[#50240A]"
            />
            <span>{t('Thêm thạch cà phê')}</span>
          </span>
          <span className="font-mono text-xs font-semibold tabular-nums text-light-primary">
            +5.000đ
          </span>
        </label>

        <div className="flex items-center justify-between rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest p-3.5">
          <span className="text-xs font-semibold text-light-on-surface">{t('Số lượng')}</span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-label="Giảm"
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full border border-light-outline-variant flex items-center justify-center text-light-primary"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="font-mono text-sm font-semibold tabular-nums w-6 text-center">{qty}</span>
            <button
              type="button"
              aria-label="Tăng"
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="sticky bottom-0 z-20 p-3.5 bg-light-surface-container-lowest border-t border-light-outline-variant">
        <button
          type="button"
          onClick={() => {
            addToCart({
              itemId: dish.id,
              name: dish.name,
              image: dish.image,
              size,
              sugar,
              ice,
              topping,
              unitPrice,
              qty,
            });
            setZaloRoute('cart');
          }}
          className="w-full rounded-full bg-light-primary text-light-on-primary py-3.5 text-xs font-semibold hover:opacity-95"
        >
          {t('Thêm vào giỏ hàng')} • {formatVnd(total)}
        </button>
      </div>
    </div>
  );
}

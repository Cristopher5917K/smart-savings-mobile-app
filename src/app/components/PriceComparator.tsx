import { useState } from 'react';
import { Search, ShoppingCart, TrendingDown, Store, ChevronDown, ChevronUp, BarChart2 } from 'lucide-react';

type Store = { name: string; price: number; logo: string; inStock: boolean };
type Product = { id: number; name: string; category: string; unit: string; stores: Store[] };

const products: Product[] = [
  {
    id: 1,
    name: 'Leche Entera Lala 1L',
    category: 'Lácteos',
    unit: '1 litro',
    stores: [
      { name: 'Walmart', price: 22.5, logo: 'W', inStock: true },
      { name: 'Chedraui', price: 24.0, logo: 'C', inStock: true },
      { name: 'Soriana', price: 23.5, logo: 'S', inStock: false },
      { name: 'Oxxo', price: 27.0, logo: 'O', inStock: true },
    ],
  },
  {
    id: 2,
    name: 'Aceite Capullo 900ml',
    category: 'Abarrotes',
    unit: '900 ml',
    stores: [
      { name: 'Walmart', price: 48.0, logo: 'W', inStock: true },
      { name: 'Chedraui', price: 45.5, logo: 'C', inStock: true },
      { name: 'Soriana', price: 47.0, logo: 'S', inStock: true },
      { name: 'Oxxo', price: 54.0, logo: 'O', inStock: true },
    ],
  },
  {
    id: 3,
    name: 'Arroz Morelos 1kg',
    category: 'Abarrotes',
    unit: '1 kg',
    stores: [
      { name: 'Walmart', price: 28.0, logo: 'W', inStock: true },
      { name: 'Chedraui', price: 30.0, logo: 'C', inStock: false },
      { name: 'Soriana', price: 26.5, logo: 'S', inStock: true },
      { name: 'Oxxo', price: 35.0, logo: 'O', inStock: true },
    ],
  },
  {
    id: 4,
    name: 'Jabón Zote 400g',
    category: 'Limpieza',
    unit: '400 g',
    stores: [
      { name: 'Walmart', price: 18.0, logo: 'W', inStock: true },
      { name: 'Chedraui', price: 17.5, logo: 'C', inStock: true },
      { name: 'Soriana', price: 19.0, logo: 'S', inStock: true },
      { name: 'Oxxo', price: 22.0, logo: 'O', inStock: false },
    ],
  },
];

const storeColors: Record<string, string> = {
  W: '#0071CE',
  C: '#E31837',
  S: '#F04E23',
  O: '#DA291C',
};

function ProductRow({ product }: { product: Product }) {
  const [expanded, setExpanded] = useState(false);
  const available = product.stores.filter((s) => s.inStock);
  const cheapest = available.reduce((a, b) => (a.price < b.price ? a : b), available[0]);
  const mostExpensive = available.reduce((a, b) => (a.price > b.price ? a : b), available[0]);
  const savings = cheapest && mostExpensive ? mostExpensive.price - cheapest.price : 0;

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}
    >
      <button
        className="w-full flex items-center gap-3 px-4 py-3.5 text-left"
        onClick={() => setExpanded((v) => !v)}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'rgba(39,174,96,0.08)' }}
        >
          <ShoppingCart size={16} color="#27AE60" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-xs font-semibold truncate" style={{ color: '#1e293b' }}>
            {product.name}
          </p>
          <p className="text-[10px] text-gray-400">{product.category} · {product.unit}</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {savings > 0 && (
            <span
              className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: 'rgba(39,174,96,0.1)', color: '#27AE60' }}
            >
              Ahorra ${savings.toFixed(2)}
            </span>
          )}
          {expanded ? (
            <ChevronUp size={14} color="#CBD5E1" />
          ) : (
            <ChevronDown size={14} color="#CBD5E1" />
          )}
        </div>
      </button>

      {expanded && (
        <div className="px-4 pb-4 pt-0 flex flex-col gap-2">
          <div className="h-px" style={{ background: 'rgba(0,0,0,0.05)' }} />
          {product.stores.map((store) => {
            const isCheapest = store.inStock && store.price === cheapest?.price;
            return (
              <div key={store.name} className="flex items-center gap-3">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-extrabold flex-shrink-0"
                  style={{
                    background: storeColors[store.logo] ?? '#94A3B8',
                    opacity: store.inStock ? 1 : 0.4,
                  }}
                >
                  {store.logo}
                </div>
                <span
                  className="flex-1 text-xs"
                  style={{ color: store.inStock ? '#334155' : '#94A3B8' }}
                >
                  {store.name}
                </span>
                {!store.inStock ? (
                  <span className="text-[10px] text-gray-300">Sin stock</span>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <span
                      className="text-xs font-extrabold"
                      style={{ color: isCheapest ? '#27AE60' : '#1e293b' }}
                    >
                      ${store.price.toFixed(2)}
                    </span>
                    {isCheapest && (
                      <TrendingDown size={11} color="#27AE60" />
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function PriceComparator() {
  const [query, setQuery] = useState('');

  const filtered = products.filter(
    (p) =>
      query.trim() === '' ||
      p.name.toLowerCase().includes(query.toLowerCase()) ||
      p.category.toLowerCase().includes(query.toLowerCase()),
  );

  const totalSavings = products.reduce((acc, p) => {
    const available = p.stores.filter((s) => s.inStock);
    if (available.length < 2) return acc;
    const min = Math.min(...available.map((s) => s.price));
    const max = Math.max(...available.map((s) => s.price));
    return acc + (max - min);
  }, 0);

  return (
    <div className="px-4 mt-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-6 h-6 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(13,43,85,0.08)' }}
          >
            <BarChart2 size={13} color="#0D2B55" />
          </div>
          <h3 className="text-sm font-bold" style={{ color: '#0D2B55' }}>
            Comparador de precios
          </h3>
        </div>
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full"
          style={{ background: 'rgba(39,174,96,0.1)' }}
        >
          <Store size={10} color="#27AE60" />
          <span className="text-[10px] font-bold" style={{ color: '#27AE60' }}>
            Ahorra hasta ${totalSavings.toFixed(2)}
          </span>
        </div>
      </div>

      {/* Search */}
      <div
        className="flex items-center gap-2 px-3 py-2.5 rounded-2xl mb-3"
        style={{ background: 'white', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }}
      >
        <Search size={14} color="#94A3B8" />
        <input
          className="flex-1 text-xs outline-none bg-transparent placeholder-gray-300"
          style={{ color: '#334155' }}
          placeholder="Buscar producto o categoría…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Product list */}
      <div className="flex flex-col gap-2">
        {filtered.length === 0 ? (
          <p className="text-center text-xs text-gray-300 py-4">Sin resultados</p>
        ) : (
          filtered.map((p) => <ProductRow key={p.id} product={p} />)
        )}
      </div>
    </div>
  );
}

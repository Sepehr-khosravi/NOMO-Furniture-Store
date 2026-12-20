"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { ArrowLeft, ArrowUpLeft, Heart, ShoppingBag, Leaf, Truck, ShieldCheck, Headphones, SlidersHorizontal, Search, X , ChevronDown , Check } from "lucide-react";
import { categories, products, formatToman, type FurnitureProduct } from "./data";

function ProductCard({product,index}:{product:FurnitureProduct;index:number}) { const [liked,setLiked]=useState(false); return <article className="wood-product-card" style={{animationDelay:`${index*55}ms`}}><Link href={`/products/${product.id}`} className="wood-product-photo"><Image src={product.image} alt={product.title} fill sizes="(max-width: 640px) 48vw, (max-width: 1000px) 30vw, 23vw"/><span className="wood-product-tag">{product.badge||"ساخت نُما"}</span></Link><button className={`wood-fav ${liked?"is-liked":""}`} onClick={()=>setLiked(!liked)} aria-label="علاقه‌مندی"><Heart size={17} fill={liked?"currentColor":"none"}/></button><div className="wood-product-info"><div className="wood-product-category">{product.categoryLabel}</div><Link href={`/products/${product.id}`} className="wood-product-name">{product.title}</Link><div className="wood-product-bottom"><div><b>{formatToman(product.price)}</b>{product.oldPrice&&<del>{formatToman(product.oldPrice)}</del>}</div><span className="wood-rating">★ {product.rating}</span></div></div></article> }

export function HomeStorefront(){return <main className="wood-main">
  <section className="wood-hero"><div className="wood-hero-image"/><div className="wood-hero-wash"/><div className="wood-wrap wood-hero-content"><span className="wood-eyebrow"><i/> THE ART OF LIVING WELL</span><h1>خانه، جایی‌ست<br/>برای <em>آرام‌تر زندگی کردن.</em></h1><p>مبلمان و اشیای چوبی با اصالت؛ برای فضاهایی که می‌خواهید سال‌ها دوستشان داشته باشید.</p><div className="wood-hero-actions"><Link href="/products" className="wood-btn-dark">کشف مجموعه <ArrowLeft size={17}/></Link><a href="#collections" className="wood-text-link">با جهان نُما آشنا شوید <ArrowUpLeft size={17}/></a></div><div className="wood-hero-index"><b>۰۱</b><span/> مجموعه خانه و زندگی / ۱۴۰۵</div></div><div className="wood-hero-caption">NATURAL MATERIALS · TIMELESS FORMS</div></section>
  <section className="wood-wrap wood-categories" id="collections"><div className="wood-section-head"><div><span className="wood-kicker">01 / THE COLLECTION</span><h2>هر گوشه، یک انتخاب تازه.</h2></div><Link href="/products" className="wood-inline-link">مشاهده همه مجموعه‌ها <ArrowLeft size={16}/></Link></div><div className="wood-category-grid">{categories.map((c,i)=><Link href={`/products?category=${c.id}`} className={`wood-category c${i+1}`} key={c.id}><div className="wood-category-image"><Image src={c.image} alt={c.title} fill sizes="(max-width:700px) 45vw, 25vw"/></div><div className="wood-category-meta"><span>{c.en}</span><b>{c.title}</b><small>{c.count}</small></div><ArrowUpLeft className="wood-category-arrow" size={19}/></Link>)}</div></section>
  <section className="wood-feature-band"><div className="wood-wrap wood-feature-inner"><div><span className="wood-kicker">A LITTLE MORE NATURAL</span><h2>زیبایی، از جنس طبیعت.</h2><p>چوب طبیعی، بافت‌های صمیمی و طراحی‌هایی که با گذر زمان ارزشمندتر می‌شوند.</p><Link href="/products" className="wood-btn-light">دیدن انتخاب‌های چوبی <ArrowLeft size={16}/></Link></div><div className="wood-feature-stamp"><span>MADE</span><b>TO</b><span>LAST</span><small>ساخته‌شده برای ماندن</small></div></div></section>
  <section className="wood-wrap wood-popular"><div className="wood-section-head"><div><span className="wood-kicker">02 / CURATED FOR YOU</span><h2>انتخاب‌های دوست‌داشتنی.</h2><p>چند قطعه که می‌توانند حال‌وهوای خانه را عوض کنند.</p></div><Link href="/products" className="wood-inline-link">همه محصولات <ArrowLeft size={16}/></Link></div><div className="wood-products-grid">{products.slice(0,4).map((p,i)=><ProductCard key={p.id} product={p} index={i}/>)}</div></section>
  <section className="wood-wrap wood-editorial" id="journal"><div className="wood-editorial-image"><Image src="/furniture/hero-living.webp" alt="فضای نشیمن با مبلمان طبیعی" fill sizes="(max-width:700px) 100vw, 55vw"/></div><div className="wood-editorial-copy"><span className="wood-kicker">03 / NOTES ON HOME</span><h2>خانه را با چیزهایی بسازید که دوستشان دارید.</h2><p>قرار نیست هر چیزی فقط زیبا باشد. باید لمسش کنید، کنارش زندگی کنید و هر بار که به آن نگاه می‌کنید، از انتخابتان مطمئن باشید.</p><Link href="/products" className="wood-text-link">پیدا کردن قطعه بعدی <ArrowLeft size={17}/></Link><span className="wood-editorial-number">N° 03 — NOMA JOURNAL</span></div></section>
  <section className="wood-wrap wood-service-grid"><div><Leaf/><b>متریال اصیل</b><span>انتخاب چوب و پارچه باکیفیت</span></div><div><Truck/><b>ارسال مطمئن</b><span>هماهنگی و تحویل تا در خانه</span></div><div><ShieldCheck/><b>خرید آسوده</b><span>ضمانت کیفیت و اصالت ساخت</span></div><div><Headphones/><b>مشاوره همراه</b><span>از انتخاب تا چیدمان</span></div></section>
</main>}

function SortDropdown({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);

  const options = [
    { value: "featured", label: "منتخب نُما", description: "چیدمان پیشنهادی ما" },
    { value: "low", label: "ارزان‌ترین", description: "قیمت صعودی" },
    { value: "high", label: "گران‌ترین", description: "قیمت نزولی" },
  ];

  const selected = options.find((option) => option.value === value) ?? options[0];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest(".noma-sort")
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <div className="noma-sort">
      <button
        type="button"
        className={`noma-sort-trigger ${open ? "is-open" : ""}`}
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <SlidersHorizontal size={15} strokeWidth={1.6} />

        <span className="noma-sort-label">مرتب‌سازی:</span>
        <span className="noma-sort-value">{selected.label}</span>

        <ChevronDown
          size={14}
          strokeWidth={1.7}
          className="noma-sort-chevron"
        />
      </button>

      {open && (
        <div className="noma-sort-menu" role="listbox">
          <div className="noma-sort-menu-head">
            ترتیب نمایش
          </div>

          {options.map((option) => {
            const active = value === option.value;

            return (
              <button
                key={option.value}
                type="button"
                role="option"
                aria-selected={active}
                className={`noma-sort-option ${active ? "is-active" : ""}`}
                onClick={() => {
                  onChange(option.value);
                  setOpen(false);
                }}
              >
                <span className="noma-sort-option-copy">
                  <b>{option.label}</b>
                  <small>{option.description}</small>
                </span>

                {active && (
                  <Check size={15} strokeWidth={2} />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
export function CatalogStorefront() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("featured");
  const [mobileFilters, setMobileFilters] = useState(false);
  const [sortOpen, setSortOpen] = useState(false);

  const sortOptions = [
    {
      value: "featured",
      label: "منتخب نُما",
      description: "چیدمان پیشنهادی ما",
    },
    {
      value: "low",
      label: "ارزان‌ترین",
      description: "از قیمت کمتر به بیشتر",
    },
    {
      value: "high",
      label: "گران‌ترین",
      description: "از قیمت بیشتر به کمتر",
    },
  ];

  const selectedSort =
    sortOptions.find((option) => option.value === sort) ?? sortOptions[0];

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("category");
    if (initial) setCategory(initial);
  }, []);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        event.target instanceof Element &&
        !event.target.closest(".noma-sort")
      ) {
        setSortOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") setSortOpen(false);
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const shown = useMemo(() => {
    let list = products.filter(
      (p) =>
        (category === "all" || p.category === category) &&
        `${p.title} ${p.categoryLabel}`.includes(query.trim())
    );

    if (sort === "low") {
      list.sort((a, b) => a.price - b.price);
    }

    if (sort === "high") {
      list.sort((a, b) => b.price - a.price);
    }

    return list;
  }, [query, category, sort]);

  return (
    <main className="wood-wrap wood-catalog">
      <div className="wood-breadcrumb">
        <Link href="/">خانه</Link>
        <span>/</span>
        <b>فروشگاه</b>
      </div>

      <div className="wood-catalog-intro">
        <div>
          <span className="wood-kicker">
            THE NOMA COLLECTION / ۱۴۰۵
          </span>
          <h1>قطعه‌ای برای خانه‌ات.</h1>
          <p>
            مبلمان و اکسسوری‌هایی با فرم ماندگار و متریال طبیعی.
          </p>
        </div>

        <div className="wood-catalog-count">
          <b>{shown.length.toLocaleString("fa-IR")}</b>
          <span>محصول منتخب</span>
        </div>
      </div>

      <div className="wood-catalog-toolbar">
        <div className="wood-catalog-tabs">
          <button
            className={category === "all" ? "active" : ""}
            onClick={() => setCategory("all")}
          >
            همه
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              className={category === c.id ? "active" : ""}
              onClick={() => setCategory(c.id)}
            >
              {c.title}
            </button>
          ))}
        </div>

        <div className="wood-catalog-tools">
          <label className="wood-catalog-search">
            <Search size={16} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جست‌وجو در محصولات"
            />
          </label>

          {/* Custom Sort Dropdown */}
          <div className="noma-sort">
            <button
              type="button"
              className={`noma-sort-trigger ${
                sortOpen ? "is-open" : ""
              }`}
              onClick={() => setSortOpen((current) => !current)}
              aria-expanded={sortOpen}
              aria-haspopup="listbox"
              aria-label="مرتب‌سازی محصولات"
            >
              <span className="noma-sort-icon">
                <SlidersHorizontal size={16} strokeWidth={1.7} />
              </span>

              <span className="noma-sort-copy">
                <small>مرتب‌سازی بر اساس</small>
                <b>{selectedSort.label}</b>
              </span>

              <ChevronDown
                size={15}
                className="noma-sort-chevron"
              />
            </button>

            {sortOpen && (
              <div className="noma-sort-menu" role="listbox">
                <div className="noma-sort-menu-head">
                  <span>ترتیب نمایش محصولات</span>
                  <small>ORDER BY</small>
                </div>

                {sortOptions.map((option, index) => {
                  const active = sort === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={`noma-sort-option ${
                        active ? "is-active" : ""
                      }`}
                      onClick={() => {
                        setSort(option.value);
                        setSortOpen(false);
                      }}
                      style={{
                        animationDelay: `${index * 35}ms`,
                      }}
                    >
                      <span className="noma-sort-option-copy">
                        <b>{option.label}</b>
                        <small>{option.description}</small>
                      </span>

                      <span className="noma-sort-check">
                        {active && (
                          <Check size={14} strokeWidth={2.2} />
                        )}
                      </span>
                    </button>
                  );
                })}

                <div className="noma-sort-menu-foot">
                  NŌMA — CURATED LIVING
                </div>
              </div>
            )}
          </div>

          <button
            className="wood-mobile-filter"
            onClick={() => setMobileFilters(!mobileFilters)}
          >
            <SlidersHorizontal size={17} />
            فیلتر
          </button>
        </div>
      </div>

      {mobileFilters && (
        <div className="wood-mobile-filter-panel">
          <button onClick={() => setCategory("all")}>
            همه محصولات
          </button>

          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
            >
              {c.title}
            </button>
          ))}

          <button onClick={() => setMobileFilters(false)}>
            <X size={15} />
            بستن
          </button>
        </div>
      )}

      <div className="wood-products-grid wood-catalog-grid">
        {shown.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            index={i}
          />
        ))}
      </div>

      {shown.length === 0 && (
        <div className="wood-empty">
          <Search size={28} />
          <b>چیزی پیدا نکردیم.</b>
          <span>
            عبارت دیگری جست‌وجو کن یا دسته‌بندی را تغییر بده.
          </span>
          <button
            onClick={() => {
              setQuery("");
              setCategory("all");
              setSort("featured");
            }}
          >
            پاک کردن جست‌وجو
          </button>
        </div>
      )}
    </main>
  );
}
export function ProductDetailStorefront({ id }: { id: string }) {
  const product = products.find((p) => String(p.id) === id) || products[0];

  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const cart = JSON.parse(localStorage.getItem("noma-cart") || "[]");
      const found = cart.find(
        (item: { id: number; qty: number }) => item.id === product.id
      );

      if (found) {
        setAdded(true);
        setQty(found.qty);
      }
    } catch {
      setAdded(false);
    }

    setReady(true);
  }, [product.id]);

  function toggleCart() {
    try {
      const cart: { id: number; qty: number }[] = JSON.parse(
        localStorage.getItem("noma-cart") || "[]"
      );

      if (added) {
        const next = cart.filter((item) => item.id !== product.id);
        localStorage.setItem("noma-cart", JSON.stringify(next));
        setAdded(false);
      } else {
        const found = cart.find((item) => item.id === product.id);

        if (found) {
          found.qty += qty;
        } else {
          cart.push({ id: product.id, qty });
        }

        localStorage.setItem("noma-cart", JSON.stringify(cart));
        setAdded(true);
      }

      window.dispatchEvent(new Event("noma-cart-updated"));
    } catch {
      // Storage unavailable
    }
  }

  return (
    <main className="wood-wrap wood-detail">
      <div className="wood-breadcrumb">
        <Link href="/">خانه</Link>
        <span>/</span>
        <Link href="/products">فروشگاه</Link>
        <span>/</span>
        <b>{product.title}</b>
      </div>

      <div className="wood-detail-layout">
        <div className="wood-detail-photo">
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(max-width:800px) 100vw, 52vw"
            priority
          />
          <span>MADE WITH CARE</span>
        </div>

        <div className="wood-detail-info">
          <span className="wood-kicker">
            {product.categoryLabel} / NOMA STUDIO
          </span>

          <h1>{product.title}</h1>

          <p>{product.description}</p>

          <div className="wood-detail-price">
            {formatToman(product.price)}
            {product.oldPrice && (
              <del>{formatToman(product.oldPrice)}</del>
            )}
          </div>

          <div className="wood-detail-rule" />

          <div className="wood-detail-spec">
            <span>جنس و متریال</span>
            <b>{product.material}</b>
          </div>

          <div className="wood-detail-spec">
            <span>ابعاد</span>
            <b>{product.dimensions}</b>
          </div>

          <div className="wood-detail-seller">
            <ShieldCheck size={19} strokeWidth={1.6} />

            <div>
              <b>تضمین فروشنده نُما</b>
              <span>
                تعهد به اصالت متریال و کیفیت ساخت محصول
              </span>
            </div>

            <span className="wood-detail-seller-label">ضمانت کیفیت</span>
          </div>

          <div className="wood-detail-assurance">
            <span>
              <Truck size={16} />
              ارسال هماهنگ‌شده
            </span>

            <span>
              <ShieldCheck size={16} />
              ضمانت اصالت و کیفیت
            </span>
          </div>

          {/* Purchase bar: inside product information column */}
          <div className="wood-fixed-buy">
            <div className="wood-fixed-buy-inner">
              <div className="wood-fixed-product">
                <span>مبلغ محصول</span>
                <b>{formatToman(product.price * qty)}</b>
              </div>

              <div className="wood-fixed-actions">
                <div className="wood-qty wood-fixed-qty">
                  <button
                    type="button"
                    onClick={() =>
                      setQty((current) => Math.max(1, current - 1))
                    }
                    disabled={added || qty <= 1}
                    aria-label="کاهش تعداد"
                  >
                    −
                  </button>

                  <b>{qty.toLocaleString("fa-IR")}</b>

                  <button
                    type="button"
                    onClick={() => setQty((current) => current + 1)}
                    disabled={added}
                    aria-label="افزایش تعداد"
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className={`wood-btn-dark wood-fixed-cart-button ${
                    added ? "is-added" : ""
                  }`}
                  onClick={toggleCart}
                  disabled={!ready}
                >
                  {added ? (
                    <>
                      <Check size={17} />
                      حذف از سبد خرید
                    </>
                  ) : (
                    <>
                      <ShoppingBag size={17} />
                      افزودن به سبد خرید
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="wood-related">
        <div className="wood-section-head">
          <div>
            <span className="wood-kicker">MORE TO LOVE</span>
            <h2>شاید این‌ها هم به دلت بنشینند.</h2>
          </div>

          <Link href="/products" className="wood-inline-link">
            مشاهده همه
            <ArrowLeft size={16} />
          </Link>
        </div>

        <div className="wood-products-grid">
          {products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
        </div>
      </section>
    </main>
  );
}

export function DemoCartStorefront(){const [items,setItems]=useState<{id:number;qty:number}[]>([]);const [ready,setReady]=useState(false);useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem("noma-cart")||"[]"))}catch{}setReady(true)},[]);const detailed=items.map(i=>({item:i,product:products.find(p=>p.id===i.id)})).filter(x=>x.product);const total=detailed.reduce((s,x)=>s+(x.product?.price||0)*x.item.qty,0);function update(id:number,qty:number){const next=items.map(x=>x.id===id?{...x,qty}:x).filter(x=>x.qty>0);setItems(next);localStorage.setItem("noma-cart",JSON.stringify(next))}return <main className="wood-wrap wood-cart"><div className="wood-breadcrumb"><Link href="/">خانه</Link><span>/</span><b>سبد خرید</b></div><div className="wood-cart-title"><span className="wood-kicker">YOUR SELECTION</span><h1>انتخاب‌های تو.</h1><p>چیزهایی که برای خانه‌ات انتخاب کرده‌ای.</p></div>{!ready?<div className="wood-empty"><span>در حال آماده‌سازی سبد...</span></div>:!detailed.length?<div className="wood-empty"><ShoppingBag size={30}/><b>سبدت هنوز خالی است.</b><span>از میان مجموعه نُما، چیزی برای خانه‌ات پیدا کن.</span><Link href="/products" className="wood-btn-dark">رفتن به فروشگاه <ArrowLeft size={16}/></Link></div>:<div className="wood-cart-layout"><div className="wood-cart-items">{detailed.map(({item,product})=><div className="wood-cart-row" key={item.id}><div className="wood-cart-thumb"><Image src={product!.image} alt={product!.title} fill sizes="100px"/></div><div className="wood-cart-row-copy"><Link href={`/products/${product!.id}`}>{product!.title}</Link><span>{product!.categoryLabel}</span><b>{formatToman(product!.price)}</b></div><div className="wood-qty"><button onClick={()=>update(item.id,item.qty-1)}>−</button><b>{item.qty}</b><button onClick={()=>update(item.id,item.qty+1)}>+</button></div><button className="wood-remove" onClick={()=>update(item.id,0)}>حذف</button></div>)}</div><aside className="wood-cart-summary"><span>خلاصه سفارش</span><div><span>جمع محصولات</span><b>{formatToman(total)}</b></div><div><span>هزینه ارسال</span><b>پس از هماهنگی</b></div><div className="wood-cart-total"><span>مبلغ قابل پرداخت</span><b>{formatToman(total)}</b></div><button className="wood-btn-dark" onClick={()=>alert("این یک نسخه نمایشی نمونه‌کار است؛ پرداخت واقعی فعال نیست.")}>ادامه ثبت سفارش <ArrowLeft size={16}/></button><small>نسخه نمایشی — بدون پرداخت واقعی</small></aside></div>}</main>}

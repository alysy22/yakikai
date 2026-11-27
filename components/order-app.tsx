"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  description: string;
  category: "Buffet seats" | "Drinks" | "Ice cream";
  image_url: string | null;
  image_position: string | null;
  promo_price: number | null;
  options: string[];
  per_person: boolean;
  visual_type: "can" | "bottle" | "tea" | "beer" | "soju" | "icecream" | null;
  sort_order: number;
};

type CartLine = { id: string; option?: string; quantity: number };
const groups: Product["category"][] = ["Buffet seats", "Drinks", "Ice cream"];
const storageKey = "yakikai-order-cart-v1";

function peso(amount: number) {
  return `₱${amount.toLocaleString("en-PH")}`;
}

function lineKey(id: string, option?: string) {
  return `${id}::${option ?? ""}`;
}

function ProductVisual({ product }: { product: Product }) {
  const visual = product.visual_type;
  if (!visual) return null;
  return (
    <div className={`order-art order-art--${visual}`} aria-hidden="true">
      {visual === "icecream" ? <span className="icecream-stick"><i /></span>
        : visual === "tea" ? <span className="drink-glass"><i /></span>
        : visual === "bottle" || visual === "soju" || visual === "beer" ? <span className="drink-bottle"><i /></span>
        : <span className="drink-can"><i /></span>}
      <span className="art-caption">{product.category === "Ice cream" ? "SWEET TREAT" : "COLD DRINK"}</span>
    </div>
  );
}

export default function OrderApp() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [hydrated, setHydrated] = useState(false);
  const [loadingItems, setLoadingItems] = useState(true);
  const [catalogError, setCatalogError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderError, setOrderError] = useState("");
  const [savedOrderId, setSavedOrderId] = useState("");

  useEffect(() => {
    let active = true;
    fetch("/api/items", { cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error ?? "Menu items could not be loaded.");
        return result.items as Product[];
      })
      .then((items) => { if (active) setProducts(items); })
      .catch((error: unknown) => {
        if (active) setCatalogError(error instanceof Error ? error.message : "Menu items could not be loaded.");
      })
      .finally(() => { if (active) setLoadingItems(false); });
    return () => { active = false; };
  }, []);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved) as unknown;
        if (Array.isArray(parsed)) {
          setCart(parsed.filter((line): line is CartLine =>
            line !== null && typeof line === "object" && typeof line.id === "string" &&
            Number.isInteger(line.quantity) && line.quantity > 0 &&
            (line.option === undefined || typeof line.option === "string"),
          ));
        }
      }
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem(storageKey, JSON.stringify(cart));
  }, [cart, hydrated]);

  const productById = useMemo(() => new Map(products.map((item) => [item.id, item])), [products]);
  const count = cart.reduce((sum, line) => sum + line.quantity, 0);
  const total = cart.reduce((sum, line) => sum + (productById.get(line.id)?.price ?? 0) * line.quantity, 0);

  function addToCart(product: Product) {
    const option = selectedOptions[product.id] ?? product.options?.[0];
    const key = lineKey(product.id, option);
    setSavedOrderId("");
    setOrderError("");
    setCart((current) => {
      const found = current.find((line) => lineKey(line.id, line.option) === key);
      return found
        ? current.map((line) => lineKey(line.id, line.option) === key ? { ...line, quantity: line.quantity + 1 } : line)
        : [...current, { id: product.id, option, quantity: 1 }];
    });
  }

  function updateQuantity(id: string, option: string | undefined, delta: number) {
    setCart((current) => current
      .map((line) => lineKey(line.id, line.option) === lineKey(id, option)
        ? { ...line, quantity: line.quantity + delta }
        : line)
      .filter((line) => line.quantity > 0));
  }

  async function placeOrder() {
    if (cart.length === 0 || isSubmitting) return;
    setIsSubmitting(true);
    setOrderError("");
    setSavedOrderId("");
    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error ?? "The order could not be saved.");
      setSavedOrderId(result.orderId as string);
      setCart([]);
    } catch (error) {
      setOrderError(error instanceof Error ? error.message : "The order could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  function scrollToCart() {
    document.getElementById("order-cart")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="order-page">
      <section className="order-intro">
        <div>
          <p className="eyebrow">GRILL · REFILL · REPEAT</p>
          <h1>Build your<br /><em>Yakikai order.</em></h1>
          <p className="order-lede">Choose buffet seats by tier, then add drinks and ice cream to your cart.</p>
        </div>
        <div className="order-callout"><span>16</span><div><strong>menu options</strong><small>Prices shown in Philippine pesos</small></div></div>
      </section>

      <div className="order-layout">
        <div className="product-column">
          <nav className="order-category-nav" aria-label="Order categories">
            {groups.map((group) => <a href={`#${group.toLowerCase().replaceAll(" ", "-")}`} key={group}>{group}<span aria-hidden="true">↓</span></a>)}
          </nav>
          {catalogError && <p className="catalog-message catalog-message--error" role="alert">{catalogError}</p>}
          {loadingItems && <p className="catalog-message" role="status">Loading Yakikai’s menu…</p>}
          {!loadingItems && !catalogError && products.length === 0 && <p className="catalog-message" role="status">No menu items are available right now.</p>}

          {groups.map((group) => (
            <section className="order-group" id={group.toLowerCase().replaceAll(" ", "-")} key={group}>
              <div className="order-group-heading"><p className="eyebrow">{group === "Buffet seats" ? "PICK A TIER" : group === "Drinks" ? "ADD A SIP" : "SAVE ROOM FOR SOMETHING SWEET"}</p><h2>{group}</h2></div>
              <div className="product-grid">
                {products.filter((product) => product.category === group).map((product) => {
                  const selected = selectedOptions[product.id] ?? product.options?.[0] ?? "";
                  return (
                    <article className={`product-card product-card--${group === "Buffet seats" ? "tier" : "extra"}`} key={product.id}>
                      <div className={`product-photo ${product.visual_type ? "product-photo--illustrated" : ""}`}>
                        {product.visual_type ? <ProductVisual product={product} /> : product.image_url ? <Image src={product.image_url} alt="" fill sizes="(max-width: 650px) 45vw, (max-width: 1000px) 35vw, 25vw" style={{ objectPosition: product.image_position ?? "center" }} /> : <div className="product-photo-placeholder" />}
                        <span className="product-category">{group === "Buffet seats" ? "UNLIMITED · PER DINER" : group.toUpperCase()}</span>
                      </div>
                      <div className="product-info">
                        <div className="product-title-line"><h3>{product.name}</h3><strong>{peso(product.price)}</strong></div>
                        {product.promo_price !== null && <p className="promo-note">Weekday promo {peso(product.promo_price)} · Regular {peso(product.price)}</p>}
                        <p className="product-description">{product.description}</p>
                        {product.options.length > 0 && (
                          <label className="variant-field">
                            <span>Choose option</span>
                            <select value={selected} onChange={(event) => setSelectedOptions((current) => ({ ...current, [product.id]: event.target.value }))}>
                              {product.options.map((option) => <option key={option} value={option}>{option}</option>)}
                            </select>
                          </label>
                        )}
                        <button className="add-product-button" type="button" onClick={() => addToCart(product)}><span aria-hidden="true">＋</span> Add to cart</button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <aside className="order-cart" id="order-cart" aria-labelledby="cart-title">
          <div className="cart-heading"><div><p className="eyebrow">YOUR PICKS</p><h2 id="cart-title">Your cart <span>{count}</span></h2></div><span className="cart-bag" aria-hidden="true">▤</span></div>
          {cart.length === 0 ? (
            <div className="cart-empty"><span aria-hidden="true">＋</span><p>{savedOrderId ? "Your order is saved." : "Your cart is ready for a feast."}</p><small>{savedOrderId ? `Order reference ${savedOrderId.slice(0, 8)} · no payment was collected.` : "Add buffet seats, drinks, or ice cream to get started."}</small></div>
          ) : (
            <ul className="cart-lines">
              {cart.map((line) => {
                const product = productById.get(line.id);
                if (!product) return null;
                return (
                  <li className="cart-line" key={lineKey(line.id, line.option)}>
                    <div className="cart-line-main"><div><strong>{product.name}</strong>{line.option && <small>{line.option}</small>}{product.per_person && <small>Per diner</small>}</div><b>{peso(product.price * line.quantity)}</b></div>
                    <div className="cart-line-controls">
                      <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(line.id, line.option, -1)}>−</button>
                      <span aria-label={`Quantity ${line.quantity}`}>{line.quantity}</span>
                      <button type="button" aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(line.id, line.option, 1)}>＋</button>
                      <button className="remove-line" type="button" onClick={() => setCart((current) => current.filter((item) => lineKey(item.id, item.option) !== lineKey(line.id, line.option)))}>Remove</button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
          <div className="cart-total"><span>Subtotal</span><strong>{peso(total)}</strong></div>
          <p className="cart-note">Regular prices are used in the cart. Weekday buffet promos are shown on their tier cards; solo diner promos do not apply.</p>
          {orderError && <p className="order-feedback order-feedback--error" role="alert">{orderError}</p>}
          {savedOrderId && <p className="order-feedback order-feedback--success" role="status">Order saved to the database. No payment was collected.</p>}
          <button className="checkout-button" type="button" onClick={placeOrder} disabled={cart.length === 0 || isSubmitting}>{isSubmitting ? "Saving order…" : "Place order"}</button>
          <small className="checkout-note">This saves a pending order in the database. Payment is not connected.</small>
        </aside>
      </div>

      <button className="mobile-cart-bar" type="button" onClick={scrollToCart} aria-label={`View cart with ${count} items, subtotal ${peso(total)}`}>
        <span><b>{count}</b> {count === 1 ? "item" : "items"}<small>{peso(total)}</small></span><strong>View cart <span aria-hidden="true">↑</span></strong>
      </button>
    </div>
  );
}

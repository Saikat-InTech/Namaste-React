import { useState } from "react";
import { Link } from "react-router-dom";
import { CARD_LOGO_URL } from "../util/constant";
import { useCart } from "../context/CartContext";
import PayNowButton from "./PayNowButton";

const formatRupees = (paise) => `₹${(paise / 100).toFixed(2)}`;

const CartPage = () => {
  const { items, itemCount, subtotal, setQuantity, removeItem, clearCart } = useCart();
  const [paymentId, setPaymentId] = useState("");

  const handlePaymentSuccess = (verification) => {
    setPaymentId(verification.paymentId);
    clearCart();
  };

  return (
    <main className="mx-auto max-w-6xl px-5 py-9 lg:px-8 lg:py-12">
      <div className="mb-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#49825e]">Your order</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-[#173d2d] sm:text-4xl">Shopping cart</h1>
        <p className="mt-2 text-sm text-slate-500">{itemCount} {itemCount === 1 ? "item" : "items"} ready for the table</p>
      </div>

      {paymentId ? (
        <section className="max-w-xl border border-slate-200 bg-white p-6">
          <h2 className="text-xl font-bold">Payment successful</h2>
          <p className="mt-2">Your payment was received.</p>
          <p className="mt-2 text-sm">Payment ID: {paymentId}</p>
          <Link to="/" className="mt-5 inline-block underline">Back to home</Link>
        </section>
      ) : items.length === 0 ? (
        <section className="rounded-[1.6rem] border border-dashed border-[#d8ddd5] bg-white px-6 py-16 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#eef5ec] text-2xl" aria-hidden="true">🛍</span>
          <h2 className="mt-5 text-xl font-bold text-[#173d2d]">Your cart is waiting for something delicious</h2>
          <p className="mt-2 text-sm text-slate-500">Browse the menu and add a few favourites.</p>
          <Link to="/" className="mt-6 inline-flex rounded-xl bg-[#173d2d] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#24583e]">Explore restaurants</Link>
        </section>
      ) : (
        <div className="grid items-start gap-6 lg:grid-cols-[1fr_340px]">
          <section className="overflow-hidden rounded-[1.6rem] border border-[#e7e5dc] bg-white">
            <div className="flex items-center justify-between border-b border-[#eeece5] px-5 py-4 sm:px-6">
              <h2 className="font-bold text-[#173d2d]">Your items</h2>
              <button type="button" onClick={clearCart} className="text-sm font-semibold text-slate-500 hover:text-red-600">Clear cart</button>
            </div>
            <ul className="divide-y divide-[#eeece5]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 px-5 py-5 sm:px-6">
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#f1efe9] sm:h-24 sm:w-24">
                    {item.imageId && <img src={`${CARD_LOGO_URL}${item.imageId}`} alt="" className="h-full w-full object-cover" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-bold text-[#173d2d]">{item.name}</h3>
                        <p className="mt-1 text-sm text-slate-500">{formatRupees(item.price)} each</p>
                      </div>
                      <p className="shrink-0 font-bold text-[#263c2f]">{formatRupees(item.price * item.quantity)}</p>
                    </div>
                    <div className="mt-4 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-[#dfe4dc]">
                        <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => setQuantity(item.id, item.quantity - 1)} className="h-9 w-9 text-lg font-semibold text-[#276c48] hover:bg-[#f3f7f1]">−</button>
                        <span className="min-w-8 text-center text-sm font-bold text-[#173d2d]">{item.quantity}</span>
                        <button type="button" aria-label={`Add one ${item.name}`} onClick={() => setQuantity(item.id, item.quantity + 1)} className="h-9 w-9 text-lg font-semibold text-[#276c48] hover:bg-[#f3f7f1]">+</button>
                      </div>
                      <button type="button" onClick={() => removeItem(item.id)} className="text-xs font-semibold text-slate-400 hover:text-red-600">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#eeece5] px-5 py-4 sm:px-6">
              <Link to="/menu/596698" className="text-sm font-bold text-[#277047] hover:text-[#173d2d]">← Add more dishes</Link>
            </div>
          </section>

          <aside className="rounded-[1.6rem] border border-[#e7e5dc] bg-white p-5 shadow-[0_8px_28px_rgba(35,45,38,0.04)] sm:p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-extrabold text-[#173d2d]">Order summary</h2>
            <div className="mt-5 flex justify-between text-sm text-slate-600"><span>Subtotal</span><span>{formatRupees(subtotal)}</span></div>
            <div className="mt-3 flex justify-between text-sm text-slate-600"><span>Delivery</span><span className="font-semibold text-[#277047]">Free</span></div>
            <div className="my-5 border-t border-dashed border-[#dfe4dc]" />
            <div className="flex justify-between text-base font-extrabold text-[#173d2d]"><span>Total</span><span>{formatRupees(subtotal)}</span></div>
            <PayNowButton amount={subtotal} itemName={`Food order (${itemCount} items)`} onSuccess={handlePaymentSuccess} />
            <p className="mt-3 text-center text-xs leading-5 text-slate-400">Secure payment powered by Razorpay</p>
          </aside>
        </div>
      )}
    </main>
  );
};

export default CartPage;

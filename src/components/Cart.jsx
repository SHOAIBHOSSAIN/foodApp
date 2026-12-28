import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { items, changeQuantity } = useCart();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-4 pb-12 pt-24 sm:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Your Cart</h1>
      {items.length === 0 ? (
        <div className="rounded-xl bg-gray-50 p-8 text-center">
          <p className="mb-5 text-gray-600">Your cart is empty.</p>
          <Link to="/menu" className="rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600">
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((item) => (
              <article key={item._id} className="flex items-center gap-4 rounded-xl bg-white p-4 shadow-sm">
                <img src={item.image} alt={item.name} className="h-20 w-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1">
                  <h2 className="font-semibold text-gray-800">{item.name}</h2>
                  <p className="text-sm text-gray-500">${item.price} each</p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => changeQuantity(item._id, -1)} aria-label={`Remove one ${item.name}`} className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200">−</button>
                  <span className="min-w-4 text-center">{item.quantity}</span>
                  <button onClick={() => changeQuantity(item._id, 1)} aria-label={`Add one ${item.name}`} className="h-8 w-8 rounded-full bg-gray-100 font-bold hover:bg-gray-200">+</button>
                </div>
                <p className="w-20 text-right font-semibold">${item.price * item.quantity}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t pt-5 text-xl font-bold">
            <span>Total</span>
            <span>${total}</span>
          </div>
          <div className="mt-6 flex justify-end">
            <Link to="/checkout" className="rounded-lg bg-red-500 px-6 py-3 font-semibold text-white hover:bg-red-600">
              Continue to Checkout
            </Link>
          </div>
        </>
      )}
    </main>
  );
};

export default Cart;

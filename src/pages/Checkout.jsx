import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { items, createOrder } = useCart();
  const navigate = useNavigate();
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    createOrder({
      name: formData.get("name"),
      phone: formData.get("phone"),
      address: formData.get("address"),
    });
    navigate("/track-order");
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-3xl px-4 pb-12 pt-24 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-800">Checkout</h1>
        <p className="mb-6 text-gray-600">Your cart is empty. Add something from the menu to continue.</p>
        <Link to="/menu" className="rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600">
          Browse the menu
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-4 pb-12 pt-24 sm:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Checkout</h1>
      <div className="grid gap-8 md:grid-cols-[1.3fr_0.7fr]">
        <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-white p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-800">Delivery details</h2>
          <label className="block text-sm font-medium text-gray-700">
            Full name
            <input required name="name" autoComplete="name" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-red-500" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Phone number
            <input required type="tel" name="phone" autoComplete="tel" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-red-500" />
          </label>
          <label className="block text-sm font-medium text-gray-700">
            Delivery address
            <textarea required name="address" autoComplete="street-address" rows="3" className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-red-500" />
          </label>
          <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-600">Payment: Cash on delivery</p>
          <button type="submit" className="w-full rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600">
            Place Order · ${total}
          </button>
          <p className="text-xs text-gray-500">Demo checkout only. No payment is collected and order details are not sent to a server.</p>
        </form>

        <aside className="h-fit rounded-xl bg-gray-50 p-6">
          <h2 className="mb-4 text-xl font-semibold text-gray-800">Order summary</h2>
          <ul className="space-y-3">
            {items.map((item) => (
              <li key={item._id} className="flex justify-between gap-4 text-sm text-gray-700">
                <span>{item.name} × {item.quantity}</span>
                <span>${item.price * item.quantity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-5 flex justify-between border-t pt-4 font-bold text-gray-900">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </aside>
      </div>
    </main>
  );
};

export default Checkout;

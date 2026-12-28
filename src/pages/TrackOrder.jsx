import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const trackingSteps = [
  { title: "Order placed", detail: "Your order is in our system.", complete: true },
  { title: "Order confirmed", detail: "The restaurant has received your order.", current: true },
  { title: "Being prepared", detail: "Your meal is being freshly prepared." },
  { title: "Out for delivery", detail: "A courier will bring your order to you." },
  { title: "Delivered", detail: "Enjoy your meal!" },
];

const TrackOrder = () => {
  const { currentOrder } = useCart();

  if (!currentOrder) {
    return (
      <main className="mx-auto min-h-[60vh] max-w-3xl px-4 pb-12 pt-24 text-center">
        <h1 className="mb-3 text-3xl font-bold text-gray-800">Track your order</h1>
        <p className="mb-6 text-gray-600">You don’t have a recent order to track yet.</p>
        <Link to="/menu" className="rounded-lg bg-red-500 px-5 py-3 font-semibold text-white hover:bg-red-600">
          Explore the menu
        </Link>
      </main>
    );
  }

  const orderTime = new Date(currentOrder.createdAt);
  const estimatedDelivery = new Date(orderTime.getTime() + 45 * 60 * 1000);

  return (
    <main className="mx-auto min-h-[60vh] max-w-5xl px-4 pb-14 pt-24 sm:px-8">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-red-500">Tomato delivery</p>
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Track your order</h1>
          <p className="mt-2 text-gray-500">Order {currentOrder.id} · placed {orderTime.toLocaleString()}</p>
        </div>
        <div className="rounded-2xl bg-emerald-50 px-5 py-4 text-emerald-800">
          <p className="text-xs font-semibold uppercase tracking-wider">Estimated arrival</p>
          <p className="mt-1 text-2xl font-bold">{estimatedDelivery.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}</p>
          <p className="text-sm">About 45 minutes after ordering</p>
        </div>
      </div>

      <section className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
        <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-8 flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-500">Current status</p>
              <h2 className="mt-1 text-xl font-bold text-gray-900">Order confirmed</h2>
            </div>
            <span className="rounded-full bg-emerald-100 px-3 py-1.5 text-sm font-semibold text-emerald-800">Confirmed</span>
          </div>

          <ol className="space-y-0">
            {trackingSteps.map((step, index) => (
              <li key={step.title} className="relative flex gap-4 pb-7 last:pb-0">
                {index < trackingSteps.length - 1 && (
                  <span className={`absolute left-[15px] top-8 h-[calc(100%-1rem)] w-0.5 ${step.complete ? "bg-emerald-500" : "bg-gray-200"}`} />
                )}
                <span className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${step.complete ? "bg-emerald-600 text-white" : step.current ? "border-2 border-emerald-600 bg-white text-emerald-700 ring-4 ring-emerald-50" : "bg-gray-100 text-gray-400"}`}>
                  {step.complete ? "✓" : index + 1}
                </span>
                <div className="pt-0.5">
                  <h3 className={`font-semibold ${step.complete || step.current ? "text-gray-900" : "text-gray-400"}`}>{step.title}</h3>
                  <p className={`mt-1 text-sm ${step.complete || step.current ? "text-gray-500" : "text-gray-400"}`}>{step.detail}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <aside className="space-y-6">
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Delivery details</h2>
            <p className="font-medium text-gray-800">{currentOrder.customer.name}</p>
            <p className="mt-1 text-sm text-gray-500">{currentOrder.customer.phone}</p>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">{currentOrder.customer.address}</p>
          </div>
          <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg font-bold text-gray-900">Order summary</h2>
            <ul className="space-y-3">
              {currentOrder.items.map((item) => (
                <li key={item._id} className="flex justify-between gap-3 text-sm text-gray-600">
                  <span>{item.name} × {item.quantity}</span>
                  <span>${item.price * item.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex justify-between border-t pt-4 font-bold text-gray-900">
              <span>Total</span>
              <span>${currentOrder.total}</span>
            </div>
          </div>
        </aside>
      </section>
      <p className="mt-6 text-center text-xs text-gray-400">Demo tracking status is saved in this browser and does not update from a live delivery service.</p>
    </main>
  );
};

export default TrackOrder;

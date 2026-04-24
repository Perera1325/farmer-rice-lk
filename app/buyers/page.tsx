export default function BuyersPage() {
  return (
    <main className="min-h-screen bg-[#faf7ef] px-6 py-10 text-[#1f1f1f]">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold">Buyer Rice Request</h1>
        <p className="mt-4 text-neutral-700">
          Restaurants, shops, canteens, hotels, and families can request fair
          farmer-linked rice supply.
        </p>

        <form className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="grid gap-5">
            <Input label="Buyer Name" placeholder="Enter your name" />
            <Input label="Phone Number" placeholder="07XXXXXXXX" />
            <Input label="Business Type" placeholder="Restaurant / Shop / Household" />
            <Input label="Location" placeholder="Example: Negombo" />

            <div>
              <label className="font-semibold">Rice Type</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>Nadu</option>
                <option>Samba</option>
                <option>Keeri Samba</option>
              </select>
            </div>

            <Input label="Monthly Quantity in KG" placeholder="Example: 100" />

            <div>
              <label className="font-semibold">Pack Size</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>5kg</option>
                <option>10kg</option>
                <option>25kg</option>
                <option>Bulk</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Need Delivery?</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>Yes</option>
                <option>No</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Message</label>
              <textarea
                className="mt-2 w-full rounded-xl border p-3"
                rows={4}
                placeholder="Tell us your rice requirement"
              />
            </div>

            <button
              type="button"
              className="rounded-xl bg-black px-6 py-3 font-semibold text-white"
            >
              Submit Buyer Request
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Input({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <div>
      <label className="font-semibold">{label}</label>
      <input
        className="mt-2 w-full rounded-xl border p-3"
        placeholder={placeholder}
      />
    </div>
  );
}
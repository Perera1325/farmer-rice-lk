export default function FarmersPage() {
  return (
    <main className="min-h-screen bg-[#faf7ef] px-6 py-10 text-[#1f1f1f]">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-4xl font-extrabold">Farmer Registration</h1>
        <p className="mt-4 text-neutral-700">
          Register your paddy harvest for the Goviya Rice farmer pool.
        </p>

        <form className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="grid gap-5">
            <Input label="Farmer Name" placeholder="Enter farmer name" />
            <Input label="Phone Number" placeholder="07XXXXXXXX" />
            <Input label="District" placeholder="Example: Kurunegala" />
            <Input label="Village" placeholder="Example: Maho" />

            <div>
              <label className="font-semibold">Paddy Type</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>Nadu</option>
                <option>Samba</option>
                <option>Keeri Samba</option>
              </select>
            </div>

            <Input label="Quantity in KG" placeholder="Example: 5000" />
            <Input label="Expected Price per KG" placeholder="Example: 125" />
            <Input label="Moisture Level if known" placeholder="Example: 14" />

            <div>
              <label className="font-semibold">Need Storage?</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>

            <div>
              <label className="font-semibold">Need Transport?</label>
              <select className="mt-2 w-full rounded-xl border p-3">
                <option>No</option>
                <option>Yes</option>
              </select>
            </div>

            <button
              type="button"
              className="rounded-xl bg-black px-6 py-3 font-semibold text-white"
            >
              Submit Farmer Details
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
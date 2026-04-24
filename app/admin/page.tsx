const stats = [
  { label: "Registered Farmers", value: "12" },
  { label: "Paddy Pool", value: "5,000 kg" },
  { label: "Buyer Leads", value: "8" },
  { label: "Active Batches", value: "1" },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-[#faf7ef] px-6 py-10 text-[#1f1f1f]">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-extrabold">FarmerRice LK Admin</h1>
        <p className="mt-4 text-neutral-700">
          Prototype dashboard for managing farmers, paddy pools, buyers, and
          rice batches.
        </p>

        <section className="mt-8 grid gap-6 md:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm text-neutral-500">{item.label}</p>
              <p className="mt-2 text-3xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-bold">Sample Paddy Pool</h2>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="py-3">Batch</th>
                  <th className="py-3">Type</th>
                  <th className="py-3">District</th>
                  <th className="py-3">Quantity</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="py-3 font-semibold">GR-NADU-KUR-0001</td>
                  <td className="py-3">Nadu</td>
                  <td className="py-3">Kurunegala</td>
                  <td className="py-3">5,000 kg</td>
                  <td className="py-3">Demo Batch</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
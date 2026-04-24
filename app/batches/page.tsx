import Link from "next/link";

const batches = [
  {
    code: "GR-NADU-KUR-0001",
    riceType: "Nadu",
    district: "Kurunegala",
    farmerCount: 12,
    paddyKg: 5000,
    status: "Demo Batch",
  },
];

export default function BatchesPage() {
  return (
    <main className="min-h-screen bg-[#faf7ef] px-6 py-10 text-[#1f1f1f]">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-extrabold">Goviya Rice Batches</h1>
        <p className="mt-4 text-neutral-700">
          Transparent farmer-linked rice batches with QR traceability.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {batches.map((batch) => (
            <div key={batch.code} className="rounded-2xl bg-white p-6 shadow-sm">
              <p className="text-sm font-semibold text-neutral-500">
                Batch Code
              </p>
              <h2 className="mt-2 text-2xl font-bold">{batch.code}</h2>

              <div className="mt-5 grid gap-3">
                <Info label="Rice Type" value={batch.riceType} />
                <Info label="District" value={batch.district} />
                <Info label="Farmers" value={`${batch.farmerCount} farmers`} />
                <Info label="Paddy Pool" value={`${batch.paddyKg} kg`} />
                <Info label="Status" value={batch.status} />
              </div>

              <Link
                href={`/track/${batch.code}`}
                className="mt-6 inline-block rounded-xl bg-black px-5 py-3 font-semibold text-white"
              >
                View Trace Page
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-[#faf7ef] p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}
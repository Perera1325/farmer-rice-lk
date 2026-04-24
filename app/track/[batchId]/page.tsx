export default async function TrackBatchPage({
  params,
}: {
  params: Promise<{ batchId: string }>;
}) {
  const { batchId } = await params;

  return (
    <main className="min-h-screen bg-[#faf7ef] px-6 py-10 text-[#1f1f1f]">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl bg-white p-8 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-neutral-500">
            QR Traceability Page
          </p>

          <h1 className="mt-3 text-4xl font-extrabold">Goviya Rice Batch</h1>

          <div className="mt-8 rounded-2xl bg-[#f2e7cf] p-6">
            <p className="text-sm text-neutral-600">Batch Code</p>
            <h2 className="mt-1 text-3xl font-bold">{batchId}</h2>
          </div>

          <div className="mt-8 grid gap-4">
            <Info label="Rice Type" value="Nadu Rice" />
            <Info label="District" value="Kurunegala / Maho" />
            <Info label="Farmer Group" value="12 registered farmers" />
            <Info label="Paddy Pool" value="5,000 kg" />
            <Info label="Harvest Season" value="2025/2026 Maha Season" />
            <Info label="Milling Status" value="Demo stage" />
            <Info label="Fair Price Promise" value="Farmer base payment + future profit-share model" />
          </div>

          <p className="mt-8 rounded-2xl bg-green-50 p-5 text-green-900">
            Thank you for supporting Sri Lankan farmers. This batch is part of a
            fair rice supply chain prototype that helps farmers move from
            selling low-priced paddy to owning a farmer-linked rice brand.
          </p>
        </div>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-4">
      <p className="text-sm text-neutral-500">{label}</p>
      <p className="font-bold">{value}</p>
    </div>
  );
}
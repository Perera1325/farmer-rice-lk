import Link from "next/link";
import { ArrowRight, Wheat, Users, ShieldCheck, QrCode } from "lucide-react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf7ef] text-[#1f1f1f]">
      <section className="mx-auto max-w-7xl px-6 py-8">
        <nav className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold">Goviya Rice</h1>
            <p className="text-sm text-neutral-600">Powered by FarmerRice LK</p>
          </div>

          <div className="hidden gap-6 md:flex">
            <Link href="/farmers" className="font-medium hover:underline">
              For Farmers
            </Link>
            <Link href="/buyers" className="font-medium hover:underline">
              For Buyers
            </Link>
            <Link href="/batches" className="font-medium hover:underline">
              Batches
            </Link>
            <Link href="/admin" className="font-medium hover:underline">
              Admin
            </Link>
          </div>
        </nav>

        <div className="grid items-center gap-10 py-20 md:grid-cols-2">
          <div>
            <div className="mb-5 inline-flex rounded-full bg-white px-4 py-2 text-sm font-medium shadow-sm">
              Fair rice from farmer to family
            </div>

            <h2 className="text-5xl font-extrabold leading-tight md:text-6xl">
              Farmers should not only sell paddy. Farmers should own the rice brand.
            </h2>

            <p className="mt-6 text-lg leading-8 text-neutral-700">
              FarmerRice LK helps Sri Lankan paddy farmers pool harvests,
              access partner milling, create traceable rice batches, and sell
              directly to households, restaurants, shops, and canteens under
              the Goviya Rice brand.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/farmers"
                className="inline-flex items-center justify-center rounded-xl bg-black px-6 py-3 font-semibold text-white"
              >
                Register as Farmer <ArrowRight className="ml-2 h-5 w-5" />
              </Link>

              <Link
                href="/buyers"
                className="inline-flex items-center justify-center rounded-xl border border-black px-6 py-3 font-semibold"
              >
                Request Rice Supply
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-8 shadow-xl">
            <div className="rounded-2xl bg-[#f2e7cf] p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-neutral-600">
                Sample Batch
              </p>
              <h3 className="mt-3 text-3xl font-bold">GR-NADU-KUR-0001</h3>
              <p className="mt-3 text-neutral-700">
                Nadu rice batch from Kurunegala farmer group. QR traceable,
                farmer-linked, and prepared for direct buyers.
              </p>

              <div className="mt-6 grid gap-4">
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm text-neutral-500">District</p>
                  <p className="font-bold">Kurunegala / Maho</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm text-neutral-500">Paddy Pool</p>
                  <p className="font-bold">5,000 kg Nadu</p>
                </div>
                <div className="rounded-xl bg-white p-4">
                  <p className="text-sm text-neutral-500">Farmer Group</p>
                  <p className="font-bold">12 farmers</p>
                </div>
              </div>

              <Link
                href="/track/GR-NADU-KUR-0001"
                className="mt-6 inline-flex items-center rounded-xl bg-black px-5 py-3 font-semibold text-white"
              >
                View QR Trace Page <QrCode className="ml-2 h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <section className="grid gap-6 py-10 md:grid-cols-4">
          <Feature
            icon={<Wheat />}
            title="Paddy Pooling"
            text="Farmers combine harvests to create stronger selling power."
          />
          <Feature
            icon={<Users />}
            title="Direct Buyers"
            text="Restaurants, shops, and families can buy farmer-linked rice."
          />
          <Feature
            icon={<ShieldCheck />}
            title="Fair Price Logic"
            text="Farmers receive fair base payment and future profit-share model."
          />
          <Feature
            icon={<QrCode />}
            title="QR Traceability"
            text="Each rice batch can show district, farmer group, and batch story."
          />
        </section>
      </section>
    </main>
  );
}

function Feature({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#f2e7cf]">
        {icon}
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-3 text-neutral-600">{text}</p>
    </div>
  );
}
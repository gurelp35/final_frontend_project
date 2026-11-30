export default function DashboardPage() {
    const salesData = [
        { year: "2022", sales: 43000 },
        { year: "2023", sales: 58000 },
        { year: "2024", sales: 76000 },
    ];

    const chartMax = Math.ceil(Math.max(...salesData.map((item) => item.sales)) / 10000) * 10000;
    const formatSales = (value: number) => new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP", maximumFractionDigits: 0 }).format(value);

    return (
        <main className="min-h-screen bg-slate-100 p-4 sm:p-8">
            <section className="mx-auto max-w-5xl rounded-2xl bg-white p-4 shadow sm:p-8">
                <h1 className="mb-4 text-3xl font-bold text-slate-900">
                    Sales Dashboard
                </h1>

                <p className="mb-6 text-slate-600">
                    Mock sales data for 2022, 2023 and 2024 created with Next.js,
                    TypeScript and Tailwind CSS.
                </p>

                <div className="grid gap-4 md:grid-cols-3">
                    {salesData.map((item) => (
                        <div
                            key={item.year}
                            className="rounded-xl bg-blue-50 p-6 text-center"
                        >
                            <h2 className="text-xl font-bold text-blue-700">{item.year}</h2>
                            <p className="mt-2 text-2xl font-bold text-slate-900">
                                {formatSales(item.sales)}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 rounded-xl bg-slate-50 p-6">
                    <h2 className="mb-4 text-xl font-bold">Annual sales comparison</h2>

                    <p className="mb-4 text-sm text-slate-600">All bars use the same zero-based scale, from £0 to {formatSales(chartMax)}.</p>
                    {salesData.map((item) => (
                        <div key={item.year} className="mb-4">
                            <div className="mb-1 flex justify-between text-sm">
                                <span>{item.year}</span>
                                <span>{formatSales(item.sales)}</span>
                            </div>
                            <div className="h-5 rounded bg-slate-200" aria-hidden="true">
                                <div
                                    className="h-5 rounded bg-blue-600"
                                    style={{ width: `${(item.sales / chartMax) * 100}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
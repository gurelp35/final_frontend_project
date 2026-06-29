export default function DashboardPage() {
    const salesData = [
        { year: "2022", sales: 43000 },
        { year: "2023", sales: 58000 },
        { year: "2024", sales: 76000 },
    ];

    return (
        <main className="min-h-screen bg-slate-100 p-8">
            <section className="mx-auto max-w-5xl rounded-2xl bg-white p-8 shadow">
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
                                £{item.sales.toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-8 rounded-xl bg-slate-50 p-6">
                    <h2 className="mb-4 text-xl font-bold">Simple Sales Chart</h2>

                    {salesData.map((item) => (
                        <div key={item.year} className="mb-4">
                            <div className="mb-1 flex justify-between text-sm">
                                <span>{item.year}</span>
                                <span>£{item.sales.toLocaleString()}</span>
                            </div>
                            <div className="h-5 rounded bg-slate-200">
                                <div
                                    className="h-5 rounded bg-blue-600"
                                    style={{ width: `${item.sales / 1000}%` }}
                                />
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
}
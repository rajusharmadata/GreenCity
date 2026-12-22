export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-12 w-full flex flex-col gap-5">
      <h1 className="text-3xl font-bold text-white">Community</h1>
        <p className="text-gray-300 leading-relaxed">The community feed is where GreenCity users share updates about their neighbourhood: clean-up drives, resolved reports, and local green initiatives.</p>
        <p className="text-gray-300 leading-relaxed">Posts come from the backend community API. Sign in from the auth page to join in, and check the dashboard for the latest activity near you.</p>
    </div>
  )
}

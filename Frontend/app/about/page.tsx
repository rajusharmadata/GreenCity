export default function Page() {
  return (
    <div className="max-w-3xl mx-auto px-8 py-12 w-full flex flex-col gap-5">
      <h1 className="text-3xl font-bold text-white">About GreenCity</h1>
        <p className="text-gray-300 leading-relaxed">GreenCity is a smart urban eco-platform for reporting civic issues, finding lower-emission transport options, and tracking your personal impact.</p>
        <p className="text-gray-300 leading-relaxed">Citizens can report hazards, waste, or damaged infrastructure with photo evidence, then follow the report as it gets resolved. Points and leaderboards reward people who keep participating.</p>
        <p className="text-gray-300 leading-relaxed">The project has three parts: this Next.js web frontend, an Express and MongoDB backend, and an Expo mobile app in the GreenCity folder of the repository.</p>
    </div>
  )
}

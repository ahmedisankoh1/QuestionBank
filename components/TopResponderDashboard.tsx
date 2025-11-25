interface TopResponder {
  name: string
  picture: string
  week: string
  streak: number
}

interface TopResponderDashboardProps {
  topResponder: TopResponder
}

export default function TopResponderDashboard({ topResponder }: TopResponderDashboardProps) {
  return (
    <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8">
      <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6">
        Top Responder of the Week
      </h2>
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 md:gap-6">
        <div className="relative flex-shrink-0">
          <img
            src={topResponder.picture}
            alt={topResponder.name}
            className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-gray-200"
            onError={(e) => {
              // Fallback to placeholder if image fails to load
              const target = e.target as HTMLImageElement
              target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(topResponder.name)}&size=128&background=gray&color=fff`
            }}
          />
          {topResponder.streak > 1 && (
            <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 text-xs font-bold px-2 py-1 rounded-full border-2 border-white shadow-md">
              {topResponder.streak}-week streak
            </div>
          )}
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h3 className="text-xl md:text-2xl font-semibold text-gray-900 mb-2">
            {topResponder.name}
          </h3>
          <p className="text-gray-600 text-sm md:text-base">
            {topResponder.week}
          </p>
          {topResponder.streak > 1 && (
            <p className="text-yellow-600 text-sm md:text-base font-medium mt-2">
              🏆 {topResponder.streak} consecutive weeks as top responder!
            </p>
          )}
        </div>
      </div>
    </div>
  )
}


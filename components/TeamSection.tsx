interface TeamMember {
  id: number
  name: string
  department: string
  level: string
  picture: string
}

interface TeamSectionProps {
  teamMembers: TeamMember[]
}

export default function TeamSection({ teamMembers }: TeamSectionProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {teamMembers.map((member) => (
        <div
          key={member.id}
          className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
        >
          <div className="flex flex-col items-center text-center">
            <img
              src={member.picture}
              alt={member.name}
              className="w-20 h-20 md:w-24 md:h-24 rounded-full object-cover mb-4 border-2 border-gray-200"
              onError={(e) => {
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement
                target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(member.name)}&size=96&background=gray&color=fff`
              }}
            />
            <h3 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
              {member.name}
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-1">
              {member.department}
            </p>
            <p className="text-gray-500 text-xs md:text-sm">
              {member.level}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}


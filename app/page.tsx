import TeamSection from '@/components/TeamSection'
import TopResponderDashboard from '@/components/TopResponderDashboard'
import MessageSubmission from '@/components/MessageSubmission'
import teamData from '@/data/team-data.json'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Introduction Section */}
      <section className="px-4 py-12 md:py-16 lg:py-20">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-sm p-6 md:p-8 lg:p-10">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 md:mb-6">
              Question Bank Initiative
            </h1>
            <div className="space-y-4 text-gray-700 text-base md:text-lg leading-relaxed">
              <p>
                Welcome to the Question Bank initiative, a volunteer-based mentorship program 
                designed to support students in their academic journey. Our dedicated team of 
                mentors provides guidance, answers questions, and helps students navigate their 
                educational challenges.
              </p>
              <p>
                Through this platform, students can connect with experienced mentors who are 
                committed to sharing knowledge and fostering academic growth. Our mentors come 
                from various departments and levels, bringing diverse perspectives and expertise 
                to help you succeed.
              </p>
              <p>
                Whether you need help with coursework, career advice, or general academic support, 
                our Question Bank community is here to assist you every step of the way.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Top Responder Dashboard */}
      <section className="px-4 py-8 md:py-12">
        <div className="max-w-4xl mx-auto">
          <TopResponderDashboard topResponder={teamData.topResponder} />
        </div>
      </section>

      {/* Team Section */}
      <section className="px-4 py-8 md:py-12">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 md:mb-8 text-center">
            Our Team
          </h2>
          <TeamSection teamMembers={teamData.teamMembers} />
        </div>
      </section>

      {/* Anonymous Message Submission */}
      <section className="px-4 py-8 md:py-12">
        <div className="max-w-2xl mx-auto">
          <MessageSubmission />
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-6 md:py-8 bg-gray-100">
        <div className="max-w-4xl mx-auto text-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} Question Bank Initiative. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}


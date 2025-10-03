export default function SkillsList({ skills }) {
  return (
    <section className="mt-8 bg-gray-900 border border-gray-700 shadow p-6 rounded-xl max-w-sm w-full text-center mx-auto">
      <h3 className="text-3xl font-bold mb-4 text-white">Skills</h3>
      <ul className="space-y-2 list-none p-0 text-center">
        {skills.map((skill, index) => (
          <li
            key={index}
            className="text-lg text-gray-300 hover:text-white transition-colors duration-200"
          >
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}

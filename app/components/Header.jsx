export default function Header({ name }) {
  return (
    <header className="mb-8 text-center">
      <h1 className="text-5xl font-extrabold text-white hover:text-gray-300 transition-colors duration-300">
        My Profile
      </h1>
      <h2 className="text-xl text-gray-400 mt-2">{name}</h2>
    </header>
  );
}

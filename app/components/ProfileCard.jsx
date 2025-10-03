export default function ProfileCard({
  name = "Your Name",
  age = 20,
  description = "This is a short description about me.",
  imageUrl = "https://picsum.photos/200"
}) {
  return (
    <div className="bg-gray-900 border border-gray-700 shadow p-6 rounded-xl max-w-sm w-full mx-auto text-center mt-6">
      <img
        src={imageUrl}
        alt={name}
        className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
      />
      <h2 className="text-2xl font-bold text-white">{name}</h2>
      <p className="text-gray-300 mt-1">Age: {age}</p>
      <p className="text-gray-400 mt-2">{description}</p>
    </div>
  );
}

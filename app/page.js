import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import SkillsList from "./components/SkillsList";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen p-8">
      <Header name="BSIT Student | Future Developer" />

      <ProfileCard
        name="Gemboy C. Abello"
        age={19}
        description="BSIT student who loves coding, online games, and basketball. Always eager to learn and improve."
        imageUrl="https://picsum.photos/200"
      />

      <SkillsList skills={["Playing Online Games", "Playing Basketball", "Problem Solving"]} />

      <Footer />
    </main>
  );
}

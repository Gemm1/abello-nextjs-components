import Header from "./components/Header";
import ProfileCard from "./components/ProfileCard";
import SkillsList from "./components/SkillsList";
import Footer from "./components/Footer";


export default function Home() {
  return (
    <main style={{ backgroundColor: "black", minHeight: "100vh", padding: "2rem" }}>
      <Header name="BSIT Student | Future Developer" />

      <ProfileCard
        name="Gemboy C. Abello"
        age={19}
        description="BSIT student who loves coding, Online Games, and basketball. Always eager to learn and improve."
      />

      <SkillsList skills={["Playing Online Games", "Playing Basketball", "Problem Solving"]} />

      <Footer />
    </main>
  );
}

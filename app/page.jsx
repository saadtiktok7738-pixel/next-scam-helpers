import FaceSeekWidget from "../components/FaceSeekWidget";

const REF = process.env.NEXT_PUBLIC_FACESEEK_REF || "YOURCODE";

export default function Page() {
  return (
    <main style={{ maxWidth: 720, margin: "2rem auto", padding: "0 1rem" }}>
      <h1>Help someone check a suspicious profile</h1>
      <p>A helper's page for sitting with a victim and checking a photo together.</p>
      <FaceSeekWidget kind="ai" refCode={REF} />
      <p><small>Be gentle; victims are often embarrassed.</small></p>
    </main>
  );
}

export default function Page() {
  return (
    <div className="text-black font-cormorantGaramond font-light text-6xl bg-white">
      Hello how are you??
      <p className="font-poppins">This should be poppins</p>
      <div style={{ fontFamily: "var(--font-poppins)" }}>Test Font</div>
      <div style={{ fontFamily: "var(--font-cormorant-garamond)" }}>
        Cormorant Test
      </div>
    </div>
  );
}

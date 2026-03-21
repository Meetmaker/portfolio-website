export default function Footer() {
  return (
    <footer
      className="text-center px-10 py-7 text-sm text-[#D4DBE5F5]"
      style={{
        background: "var(--navy)",
        borderTop: "2px solid var(--gold)",
      }}
    >
      &copy; 2025{" "}
      <span style={{ color: "var(--gold-light)" }}>Meet Patel</span>{" "}
      · Ahmedabad, Gujarat · Designed with care
    </footer>
  );
}

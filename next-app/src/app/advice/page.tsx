import advice from "../../../data/advice.json";
import AdviceGrid from "./AdviceGrid";

export default function AdvicePage() {
  return (
    <main>
      <section className="advice-section">
        <div className="advice-spacer" aria-hidden="true" />
        <div className="advice-heading"><h1 className="advice-title capsize">Advice</h1></div>
      </section>
      <AdviceGrid articles={advice} />
    </main>
  );
}

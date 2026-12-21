import advice from "../../../data/advice.json";
import AdviceGrid from "./AdviceGrid";

export default function AdvicePage() {
  return (
    <main>
      <section className="advice-heading">
        <h1 className="advice-title capsize">Advice</h1>
      </section>
      <AdviceGrid articles={advice} />
    </main>
  );
}

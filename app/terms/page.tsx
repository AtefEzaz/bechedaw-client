import PageHead from "../components/PageHead";
const terms = [["Accounts","Give accurate information and keep your password private."],["Listings","Describe items honestly. Illegal, stolen or counterfeit goods are not allowed."],["Payments","Pay through the platform checkout."],["Moderation","Admins may reject listings or ban accounts that break these terms."]];
export default function Terms() {
  return <><PageHead title="Terms of use" text="The basic rules for buying and selling here." />
    <ol className="mx-auto max-w-3xl space-y-6 px-4 pt-12">{terms.map(([t, d], i) => <li key={t}><h2 className="text-xl font-bold">{i + 1}. {t}</h2><p className="text-ink/60">{d}</p></li>)}</ol></>;
}

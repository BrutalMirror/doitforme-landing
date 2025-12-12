import Link from "next/link";

export default function Page() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* HERO */}
      <section className="px-6 py-24 text-center max-w-5xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">DoItForMe</h1>
        <p className="text-xl mb-6">Η εφαρμογή για αγγαρείες, απλά και με ασφάλεια.</p>
        <p className="text-lg mb-6">🚀 Έρχεται 1 Μαρτίου στην Ελλάδα</p>
        <Link
          href="#signup"
          className="inline-block bg-black text-white px-6 py-3 rounded-xl"
        >
          Δημιούργησε λογαριασμό
        </Link>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">Πώς λειτουργεί</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold mb-2">1️⃣ Ανέβασε αυτό που χρειάζεσαι</h3>
              <p>Περιέγραψε την αγγαρεία σου, όρισε προϋπολογισμό και τοποθεσία.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold mb-2">2️⃣ Κάποιος κοντά σου το αναλαμβάνει</h3>
              <p>Άτομα της περιοχής σου βλέπουν το task και το αναλαμβάνουν.</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="font-bold mb-2">3️⃣ Ολοκλήρωση & πληρωμή με ασφάλεια</h3>
              <p>Η πληρωμή γίνεται μέσα στην εφαρμογή, χωρίς ρίσκο.</p>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR TASKS */}
      <section className="px-6 py-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">Δημοφιλείς αγγαρείες</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <TaskCard title="🧹 Καθάρισμα" text="Σπίτι, γραφείο ή συγκεκριμένος χώρος." />
            <TaskCard title="🚚 Μεταφορές" text="Κουβαλήματα, μικρές μετακομίσεις." />
            <TaskCard title="🔧 Μικροεπισκευές" text="Συναρμολόγηση και μερεμέτια." />
            <TaskCard title="🛒 Ψώνια" text="Supermarket και εξωτερικές δουλειές." />
            <TaskCard title="🏛️ Δημόσιες υπηρεσίες" text="Συνοδεία και αναμονή." />
            <TaskCard title="📦 Άλλο" text="Περιέγραψε τι χρειάζεσαι." />
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">Γιατί να μας εμπιστευτείς</h2>
          <ul className="grid md:grid-cols-2 gap-6">
            <li className="bg-white p-6 rounded-2xl shadow">💳 Ασφαλείς πληρωμές μέσα στην εφαρμογή</li>
            <li className="bg-white p-6 rounded-2xl shadow">⭐ Προφίλ & αξιολογήσεις χρηστών</li>
            <li className="bg-white p-6 rounded-2xl shadow">🔐 Χωρίς ανταλλαγή προσωπικών στοιχείων</li>
            <li className="bg-white p-6 rounded-2xl shadow">👷 Βοηθοί & επαγγελματίες όπου απαιτείται</li>
          </ul>
        </div>
      </section>

      {/* SIGNUP */}
      <section id="signup" className="px-6 py-24">
        <div className="max-w-md mx-auto text-center">
          <h2 className="text-3xl font-semibold mb-4">Δημιούργησε λογαριασμό</h2>
          <p className="mb-6">Κάνε εγγραφή από τώρα και μπαίνεις με login μόλις ανοίξει η εφαρμογή.</p>
          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              className="w-full border rounded-xl px-4 py-3"
            />
            <input
              type="password"
              placeholder="Κωδικός πρόσβασης"
              className="w-full border rounded-xl px-4 py-3"
            />
            <input
              type="password"
              placeholder="Επιβεβαίωση κωδικού"
              className="w-full border rounded-xl px-4 py-3"
            />
            <button
              type="button"
              className="w-full bg-black text-white py-3 rounded-xl"
            >
              Δημιούργησε λογαριασμό
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 py-10 border-t text-center text-sm text-gray-600">
        <p>📩 contact@doitformegr.eu</p>
        <div className="mt-2 space-x-4">
          <Link href="/terms">Όροι Χρήσης</Link>
          <Link href="/privacy">Πολιτική Απορρήτου</Link>
        </div>
        <p className="mt-4">© {new Date().getFullYear()} DoItForMe</p>
      </footer>
    </main>
  );
}

function TaskCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow">
      <h3 className="font-bold mb-2">{title}</h3>
      <p>{text}</p>
    </div>
  );
}

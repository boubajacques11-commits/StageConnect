
import {
  ArrowRight,
  Search,
  BriefcaseBusiness,
  GraduationCap,
  Building2,
  FileCheck,
  Target,
  Users,
  CheckCircle2
} from "lucide-react";

function HomePage() {
  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVIGATION */}
      <header className="border-b border-slate-100 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <a href="/" className="flex items-center gap-2">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <BriefcaseBusiness size={23} />
            </div>
            <span className="text-2xl font-bold text-blue-950">
              Stage<span className="text-blue-600">Connect</span>
            </span>
          </a>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#accueil" className="font-medium hover:text-blue-600">
              Accueil
            </a>
            <a href="#avantages" className="font-medium hover:text-blue-600">
              Avantages
            </a>
            <a href="#fonctionnement" className="font-medium hover:text-blue-600">
              Fonctionnement
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/login"
              className="hidden font-semibold text-blue-700 sm:block"
            >
              Connexion
            </a>
            <a
              href="/register"
              className="rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              S'inscrire
            </a>
          </div>

        </nav>
      </header>

      {/* HERO */}
      <main>
        <section id="accueil" className="bg-slate-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">

            <div>
              <span className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                <GraduationCap size={18} />
                Construis ton avenir professionnel
              </span>

              <h1 className="text-4xl font-extrabold leading-tight text-blue-950 md:text-6xl">
                Trouve le stage qui
                <span className="text-blue-600"> te correspond.</span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                Découvre des opportunités de stage, valorise tes compétences
                et connecte-toi avec les entreprises qui recherchent ton talent.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a
                  href="/stages"
                  className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-4 font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700"
                >
                  Explorer les stages
                  <ArrowRight size={19} />
                </a>

                <a
                  href="/register"
                  className="rounded-lg border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600"
                >
                  Créer un compte
                </a>
              </div>

              <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-600">
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" size={18} />
                  Inscription gratuite
                </span>
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-600" size={18} />
                  Recommandations personnalisées
                </span>
              </div>
            </div>

            {/* ILLUSTRATION */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-3xl bg-blue-100 opacity-60 blur-2xl" />

              <div className="relative rounded-3xl bg-blue-950 p-8 text-white shadow-2xl md:p-12">
                <div className="mb-8 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-blue-200">Ton avenir commence ici</p>
                    <h2 className="mt-2 text-2xl font-bold">
                      Opportunités de stage
                    </h2>
                  </div>
                  <div className="rounded-xl bg-white/10 p-3">
                    <Target size={30} />
                  </div>
                </div>

                <div className="space-y-4">
                  {[
                    {
                      title: "Développeur React",
                      company: "Tech Solutions",
                      city: "Casablanca",
                      score: "100%"
                    },
                    {
                      title: "Développeur Full Stack",
                      company: "Digital Agency",
                      city: "Rabat",
                      score: "85%"
                    },
                    {
                      title: "Développeur Backend",
                      company: "Innovation Lab",
                      city: "Marrakech",
                      score: "75%"
                    }
                  ].map((job, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-white p-4 text-slate-800 shadow-md"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div>
                          <h3 className="font-bold">{job.title}</h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {job.company} · {job.city}
                          </p>
                        </div>
                        <span className="rounded-lg bg-green-100 px-3 py-2 text-sm font-bold text-green-700">
                          {job.score}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-6 text-center text-sm text-blue-200">
                  Exemple de recommandations personnalisées
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* AVANTAGES */}
        <section id="avantages" className="mx-auto max-w-7xl px-6 py-20">

          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="font-semibold text-blue-600">
              POURQUOI STAGECONNECT ?
            </span>
            <h2 className="mt-3 text-3xl font-bold text-blue-950 md:text-4xl">
              Tout pour réussir ta recherche de stage
            </h2>
            <p className="mt-4 text-slate-600">
              Une plateforme unique pour simplifier la rencontre entre étudiants
              et entreprises.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-3">

            <Feature
              icon={<Search size={27} />}
              title="Recherche simplifiée"
              description="Trouve des offres selon la ville, les compétences et les entreprises."
            />

            <Feature
              icon={<Target size={27} />}
              title="Recommandations intelligentes"
              description="Découvre les stages qui correspondent à tes compétences."
            />

            <Feature
              icon={<FileCheck size={27} />}
              title="Suivi des candidatures"
              description="Dépose ton CV et suis l'évolution de toutes tes candidatures."
            />

            <Feature
              icon={<Building2 size={27} />}
              title="Espace entreprise"
              description="Les entreprises peuvent publier et gérer leurs offres."
            />

            <Feature
              icon={<Users size={27} />}
              title="Connexion professionnelle"
              description="Facilite les échanges entre étudiants et recruteurs."
            />

            <Feature
              icon={<BriefcaseBusiness size={27} />}
              title="Opportunités variées"
              description="Explore des stages dans différents secteurs d'activité."
            />

          </div>
        </section>

        {/* FONCTIONNEMENT */}
        <section id="fonctionnement" className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">

            <div className="text-center">
              <span className="font-semibold text-blue-600">
                COMMENT ÇA MARCHE ?
              </span>
              <h2 className="mt-3 text-3xl font-bold text-blue-950">
                Trois étapes pour commencer
              </h2>
            </div>

            <div className="mt-14 grid gap-8 md:grid-cols-3">
              {[
                ["01", "Crée ton compte", "Inscris-toi et complète ton profil professionnel."],
                ["02", "Trouve ton stage", "Recherche des offres et consulte les recommandations."],
                ["03", "Postule en ligne", "Envoie ton CV et suis tes candidatures."]
              ].map(([number, title, description]) => (
                <div key={number} className="rounded-2xl bg-white p-8 shadow-sm">
                  <span className="text-4xl font-extrabold text-blue-200">
                    {number}
                  </span>
                  <h3 className="mt-5 text-xl font-bold text-blue-950">
                    {title}
                  </h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    {description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* CTA */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-blue-700 px-8 py-14 text-center text-white">
            <h2 className="text-3xl font-bold md:text-4xl">
              Prêt à trouver ton prochain stage ?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-blue-100">
              Rejoins StageConnect et commence à construire ton avenir professionnel.
            </p>
            <a
              href="/register"
              className="mt-8 inline-flex items-center gap-2 rounded-lg bg-white px-7 py-4 font-bold text-blue-700 hover:bg-blue-50"
            >
              Rejoindre StageConnect
              <ArrowRight size={19} />
            </a>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xl font-bold text-blue-950">
            Stage<span className="text-blue-600">Connect</span>
          </p>
          <p className="text-sm text-slate-500">
            © 2026 StageConnect. Tous droits réservés.
          </p>
        </div>
      </footer>

    </div>
  );
}

function Feature({ icon, title, description }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-7 transition hover:-translate-y-1 hover:shadow-lg">
      <div className="inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
        {icon}
      </div>
      <h3 className="mt-5 text-xl font-bold text-blue-950">{title}</h3>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </div>
  );
}

export default HomePage;

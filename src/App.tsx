import { data } from "./data";
import { Card } from "./components/Card";

function App() {
  return (
    <div className="min-h-screen bg-background-alt font-sans text-base pb-24">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
          <h1 className="font-serif text-2xl font-bold tracking-tight">Ростов на Ладони</h1>
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-accent transition-colors">Места</a>
            <a href="#" className="hover:text-accent transition-colors">События</a>
            <a href="#" className="hover:text-accent transition-colors">Маршруты</a>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-12 flex flex-col gap-24">
        {data.map((section, sectionIdx) => (
          <section key={sectionIdx} className="flex flex-col gap-12">
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight text-base">
              {section.title}
            </h2>

            <div className="flex flex-col gap-16">
              {section.categories.map((category, categoryIdx) => (
                <div key={categoryIdx} className="flex flex-col gap-6">
                  <h3 className="font-serif text-2xl text-base opacity-90 border-b border-gray-200 pb-2">
                    {category.title}
                  </h3>

                  {/* Grid layout for 4 cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10">
                    {category.places.map((place) => (
                      <Card key={place.id} place={place} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}

export default App;

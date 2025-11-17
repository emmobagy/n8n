import Link from 'next/link';
import { MessageSquare, TrendingUp, Award, Globe } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <nav className="flex justify-between items-center mb-16">
          <div className="flex items-center gap-2">
            <Globe className="w-8 h-8 text-primary-600" />
            <h1 className="text-2xl font-bold text-gray-900">LinguaAI</h1>
          </div>
          <div className="flex gap-4">
            <Link
              href="/auth/login"
              className="px-4 py-2 text-primary-600 hover:text-primary-700 font-medium"
            >
              Accedi
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Inizia Gratis
            </Link>
          </div>
        </nav>

        {/* Hero Content */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <h2 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Impara le lingue attraverso{' '}
            <span className="text-primary-600">conversazioni reali</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Pratica con un tutor AI che corregge i tuoi errori in tempo reale e si adatta al tuo livello
          </p>
          <Link
            href="/auth/signup"
            className="inline-block px-8 py-4 bg-primary-600 text-white rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg hover:shadow-xl"
          >
            Inizia il tuo percorso
          </Link>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<MessageSquare className="w-8 h-8" />}
            title="Conversazioni AI"
            description="Chatta con un'AI intelligente in scenari realistici"
          />
          <FeatureCard
            icon={<TrendingUp className="w-8 h-8" />}
            title="Correzioni Real-time"
            description="Ricevi feedback immediato su grammatica e pronuncia"
          />
          <FeatureCard
            icon={<Award className="w-8 h-8" />}
            title="Traccia Progressi"
            description="Monitora il tuo streak e le parole apprese"
          />
          <FeatureCard
            icon={<Globe className="w-8 h-8" />}
            title="Multiple Lingue"
            description="Inglese, Spagnolo, Francese, Tedesco e altro"
          />
        </div>

        {/* How it works */}
        <div className="mt-20 max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-12">Come funziona</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <StepCard
              number="1"
              title="Scegli la tua lingua"
              description="Seleziona la lingua che vuoi imparare e fai il test di livello"
            />
            <StepCard
              number="2"
              title="Pratica conversazioni"
              description="Chatta con l'AI in scenari quotidiani realistici"
            />
            <StepCard
              number="3"
              title="Migliora costantemente"
              description="Ricevi correzioni e monitora i tuoi progressi giornalieri"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 mt-20">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 LinguaAI. Tutti i diritti riservati.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
      <div className="text-primary-600 mb-4">{icon}</div>
      <h4 className="text-lg font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center">
      <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
        {number}
      </div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

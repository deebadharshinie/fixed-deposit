import { FdForecaster } from '@/components/fd-forecaster';

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-7xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl font-bold text-primary tracking-tight">
            Fixed Deposit Forecaster
          </h1>
          <p className="mt-3 text-lg sm:text-xl text-muted-foreground font-body max-w-3xl mx-auto">
            Plan your investments with precision. Calculate future values and receive AI-powered insights for smarter financial decisions.
          </p>
        </header>

        <main>
          <FdForecaster />
        </main>
      </div>
    </div>
  );
}

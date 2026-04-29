import Header from "./Header";

export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-[url('/space-bg.jpg')] bg-cover bg-center bg-fixed">
      <div className="min-h-screen bg-[#040816]/80 backdrop-blur-sm">
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
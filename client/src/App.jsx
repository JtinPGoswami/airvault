
import Header from './components/common/Header'
import Footer from './components/common/Footer'
import StickyCallButton from './components/common/StickyCallButton'

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="min-h-[60vh] flex items-center justify-center">
        <h1 className="text-3xl font-bold text-slate-900">
          Welcome to AirVault
        </h1>
      </main>

      <Footer />

      <StickyCallButton />
    </div>
  )
}

export default App

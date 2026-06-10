import { HashRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './components/Toast';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Landing from './pages/Landing';
import SpeechToText from './pages/SpeechToText';
import Translation from './pages/Translation';
import TextToSpeech from './pages/TextToSpeech';
import Assistant from './pages/Assistant';
import DataPlatform from './pages/DataPlatform';
import Community from './pages/Community';
import Docs from './pages/Docs';
import Dashboard from './pages/Dashboard';
import SignUp from './pages/SignUp';
import SignIn from './pages/SignIn';

function Layout({ children, showFooter = true }: { children: React.ReactNode; showFooter?: boolean }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      {showFooter && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ScrollToTop />
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Layout><Landing /></Layout>} />
          <Route path="/speech-to-text" element={<Layout><SpeechToText /></Layout>} />
          <Route path="/translation" element={<Layout><Translation /></Layout>} />
          <Route path="/text-to-speech" element={<Layout><TextToSpeech /></Layout>} />
          <Route path="/assistant" element={<Layout showFooter={false}><Assistant /></Layout>} />
          <Route path="/data-platform" element={<Layout><DataPlatform /></Layout>} />
          <Route path="/community" element={<Layout><Community /></Layout>} />
          <Route path="/docs" element={<Layout><Docs /></Layout>} />
          <Route path="/dashboard" element={<Layout><Dashboard /></Layout>} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/signin" element={<SignIn />} />
        </Routes>
      </ToastProvider>
    </HashRouter>
  );
}

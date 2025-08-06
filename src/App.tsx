import Home from "./features/Home/Home";
import Navbar from "./shared/Navbar";
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import ExplorePage from './features/explore/ExplorePage';
import Footer from "./shared/Footer";
import StoryPage from "./features/story/StoryPage";
import AuthorDashboard from "./features/dashboard/AuthorDashboard";

function App() {

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/dashboard" element={<AuthorDashboard />} />
        </Routes>
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App

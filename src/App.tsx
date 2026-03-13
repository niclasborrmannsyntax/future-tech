import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/home/HomePage";
import ContactPage from "./pages/contacts/ContactPage";
import NewsPage from "./pages/news/NewsPage";
import PodcastsPage from "./pages/podcasts/PodcastsPage";
import ResourcesPage from "./pages/resources/ResourcesPage";
import BlogPage from "./pages/blog/BlogPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="podcasts" element={<PodcastsPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="blog" element={<BlogPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;

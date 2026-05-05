import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './layouts/Layout'
import Home from './pages/Home'
import Discover from './pages/Discover'
import Recipes from './pages/Recipes'
import EmptySearch from './pages/EmptySearch'
import RecipeDetail from './pages/RecipeDetail'
import RecipeBox from './pages/RecipeBox'
import Subscription from './pages/Subscription'
import Dashboard from './pages/Dashboard'
import About from './pages/About'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          {/* Discover Chefify comes before Login */}
          <Route index element={<Discover />} />
          <Route path="discover" element={<Discover />} />
          {/* Keep the original completed modal landing page accessible */}
          <Route path="auth" element={<Home />} />
          <Route path="recipes" element={<Recipes />} />
          <Route path="recipes/empty" element={<EmptySearch />} />
          <Route path="recipes/:id" element={<RecipeDetail />} />
          <Route path="recipe-box" element={<RecipeBox />} />
          <Route path="subscribe" element={<Subscription />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="about" element={<About />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

"use client";

import { useItems } from "@/hooks/useItems";
import SearchBar from "@/components/items/SearchBar";
import ItemsGrid from "@/components/items/ItemsGrid";
import Pagination from "@/components/items/Pagination";
import { motion } from "framer-motion";

export default function Home() {
  const {
    items,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    pagination,
    changePage,
  } = useItems();

  return (
    <main className="container mx-auto px-4 py-16 md:py-24 max-w-6xl">
      <div className="text-center mb-16 space-y-4">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
        >
          The Vibe Dashboard
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-gray-400 text-lg md:text-xl font-medium"
        >
          Curated collection of high-tech and high-fashion artifacts.
        </motion.p>
      </div>

      <SearchBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
      />

      <ItemsGrid items={items} loading={loading} error={error} />

      <Pagination pagination={pagination} onPageChange={changePage} />

      <footer className="mt-24 text-center text-gray-600 text-sm border-t border-white/5 pt-8">
        <p>
          &copy; 2026 Vibe Dashboard. Built with Next.js, Express & MongoDB.
        </p>
      </footer>
    </main>
  );
}

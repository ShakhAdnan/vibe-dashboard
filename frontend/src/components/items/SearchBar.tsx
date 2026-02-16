import React from "react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search } from "lucide-react";

interface SearchBarProps {
  search: string;
  setSearch: (val: string) => void;
  category: string;
  setCategory: (val: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  search,
  setSearch,
  category,
  setCategory,
}) => {
  const categories = ["All", "Technology", "Fashion", "Music", "Gear", "Art"];

  return (
    <div className="flex flex-col md:flex-row gap-4 items-center justify-center mb-12">
      <div className="relative w-full max-w-md group">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 group-focus-within:text-blue-400 transition-colors w-4 h-4" />
        <Input
          type="text"
          placeholder="Search for vibes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="pl-10 h-12 bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 rounded-full transition-all"
        />
      </div>

      <div className="w-full md:w-48">
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger className="h-12 bg-white/5 border-white/10 text-white rounded-full focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 transition-all">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent className="bg-black/90 border-white/10 text-white backdrop-blur-xl">
            {categories.map((cat) => (
              <SelectItem
                key={cat}
                value={cat}
                className="focus:bg-white/10 focus:text-blue-400 transition-colors"
              >
                {cat}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default SearchBar;

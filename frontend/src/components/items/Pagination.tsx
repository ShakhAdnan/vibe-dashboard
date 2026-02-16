import React from "react";
import { Button } from "@/components/ui/button";
import { PaginationData } from "@/types/item";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  pagination: PaginationData;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  pagination,
  onPageChange,
}) => {
  const { page, totalPages } = pagination;

  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-center gap-4 mt-12">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
        className="rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 disabled:opacity-30 transition-all"
      >
        <ChevronLeft className="w-5 h-5" />
      </Button>

      <span className="text-sm font-medium text-gray-400">
        Page <span className="text-white">{page}</span> of{" "}
        <span className="text-white">{totalPages}</span>
      </span>

      <Button
        variant="ghost"
        size="icon"
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
        className="rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 disabled:opacity-30 transition-all"
      >
        <ChevronRight className="w-5 h-5" />
      </Button>
    </div>
  );
};

export default Pagination;

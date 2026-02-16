import React from "react";
import { Item } from "@/types/item";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

interface ItemCardProps {
  item: Item;
}

const ItemCard: React.FC<ItemCardProps> = ({ item }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="glass-card h-full border-none text-white overflow-hidden group">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start mb-2">
            <Badge
              variant="secondary"
              className="bg-white/10 hover:bg-white/20 text-blue-300 border-none px-2 py-0.5 rounded-full text-[10px] uppercase tracking-wider font-semibold"
            >
              {item.category}
            </Badge>
          </div>
          <CardTitle className="text-xl font-bold group-hover:text-blue-400 transition-colors">
            {item.name}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-gray-400 line-clamp-3 leading-relaxed">
            {item.description}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ItemCard;

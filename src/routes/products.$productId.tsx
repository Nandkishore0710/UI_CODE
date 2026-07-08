import { createFileRoute, Link, useParams } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowLeft, Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { products } from "@/data/products";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$productId")({
  component: ProductDetails,
  loader: ({ params }) => {
    const product = products.find((p) => p.id === params.productId);
    if (!product) throw new Error("Product not found");
    return product;
  },
});

const deviceModels = [
  "iPhone 17 Pro Max",
  "iPhone 17 Pro",
  "iPhone 17",
  "iPhone 16 Pro Max",
  "iPhone 16 Pro",
  "iPhone 15 Pro Max",
  "Galaxy S26 Ultra",
  "Galaxy S26+",
  "Galaxy S26",
];

function ProductDetails() {
  const product = Route.useLoaderData();
  const [selectedDevice, setSelectedDevice] = useState(product.device);
  const [isAdding, setIsAdding] = useState(false);

  const handleAddToCart = () => {
    setIsAdding(true);
    setTimeout(() => {
      setIsAdding(false);
      toast.success("Added to cart", {
        description: `${product.name} (${selectedDevice}) has been added to your cart.`,
      });
    }, 600);
  };

  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden pt-24 pb-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <Link 
          to="/products" 
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-foreground transition-colors mb-10"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Collection
        </Link>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
          {/* Image Gallery Side */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="perspective-[1000px]"
          >
            <motion.div 
              className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-white shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-white/60 backdrop-blur-md after:content-[''] after:absolute after:inset-0 after:bg-gradient-to-tr after:from-white/0 after:to-white/40 after:opacity-0 hover:after:opacity-100 after:transition-opacity after:duration-700"
              whileHover={{ rotateY: 2, rotateX: 2 }}
              transition={{ duration: 0.5 }}
            >
              <motion.img
                src={product.img}
                alt={product.name}
                className="w-full h-full object-cover mix-blend-multiply"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
              <div className="absolute top-4 left-4 text-[10px] tracking-[0.28em] uppercase bg-background/80 backdrop-blur-sm px-2.5 py-1 text-foreground">
                {product.id}
              </div>
            </motion.div>
          </motion.div>

          {/* Details Side */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col justify-center"
          >
            <div className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground mb-4">
              {product.category}
            </div>
            
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-4 text-gold-gradient inline-block">
              {product.name}
            </h1>
            
            <div className="font-display text-2xl text-foreground mb-8">
              {product.price}
            </div>

            <p className="text-foreground/80 leading-relaxed mb-10 max-w-md text-sm md:text-base">
              {product.blurb} Every piece is drawn, chased and finished entirely by hand in 925 sterling silver, ensuring a unique finish that will age beautifully with time.
            </p>

            <div className="space-y-6 max-w-md">
              <div className="space-y-3">
                <label className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground font-medium block">
                  Select Device
                </label>
                <div className="relative">
                  <select 
                    value={selectedDevice}
                    onChange={(e) => setSelectedDevice(e.target.value)}
                    className="w-full appearance-none bg-muted/50 border border-border/50 rounded-none px-4 py-3.5 text-sm outline-none focus:border-foreground/50 transition-colors cursor-pointer"
                  >
                    {deviceModels.map(model => (
                      <option key={model} value={model}>{model}</option>
                    ))}
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                </div>
              </div>

              <div className="pt-4 grid grid-cols-1 gap-4">
                <button 
                  onClick={handleAddToCart}
                  disabled={isAdding}
                  className="bg-foreground text-background py-4 px-6 uppercase tracking-[0.2em] text-xs hover:bg-foreground/90 transition-colors flex items-center justify-center gap-2 relative"
                >
                  {isAdding ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-4 h-4 border-2 border-background/30 border-t-background rounded-full animate-spin"
                    />
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button className="bg-transparent border border-foreground text-foreground py-4 px-6 uppercase tracking-[0.2em] text-xs hover:bg-foreground hover:text-background transition-colors">
                  Buy it now
                </button>
              </div>

              <div className="pt-8 mt-8 border-t border-border/40 grid grid-cols-2 gap-6">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Material</div>
                  <div className="text-sm">925 Sterling Silver</div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">Crafting Time</div>
                  <div className="text-sm">7-10 Business Days</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}

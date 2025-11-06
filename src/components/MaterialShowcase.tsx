import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const materials = [
  {
    name: "Italian Leather",
    description: "Sourced from premium tanneries in Tuscany",
    features: ["Hand-finished", "Water-resistant", "Ages beautifully"],
  },
  {
    name: "Japanese Denim",
    description: "Selvedge denim from heritage mills",
    features: ["14oz weight", "Natural indigo", "Raw finish"],
  },
  {
    name: "Organic Cotton",
    description: "Sustainably grown and ethically produced",
    features: ["GOTS certified", "Carbon neutral", "Premium feel"],
  },
];

export const MaterialShowcase = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-screen py-32 px-4 overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-black via-card to-black"
        style={{ y: backgroundY }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 max-w-7xl mx-auto"
      >
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
          >
            Sustainably Crafted
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-muted-foreground tracking-wide"
          >
            Where luxury meets responsibility
          </motion.p>
        </div>

        {/* Materials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {materials.map((material, index) => (
            <motion.div
              key={material.name}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
            >
              {/* Card */}
              <div className="relative p-8 bg-card/50 backdrop-blur-sm border border-border rounded-lg overflow-hidden">
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative z-10">
                  <motion.div
                    className="w-16 h-1 bg-primary mb-6"
                    initial={{ width: 0 }}
                    whileInView={{ width: 64 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                  />
                  
                  <h3 className="text-3xl font-bold mb-4">{material.name}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {material.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {material.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.2 + i * 0.1 + 0.5 }}
                        className="flex items-center gap-2 text-sm"
                      >
                        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                        <span>{feature}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Animated Border */}
              <motion.div
                className="absolute -inset-0.5 bg-gradient-to-r from-primary via-primary to-transparent rounded-lg opacity-0 group-hover:opacity-50 blur transition-opacity duration-700"
                animate={{
                  background: [
                    "linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary)), transparent)",
                    "linear-gradient(to right, transparent, hsl(var(--primary)), hsl(var(--primary)))",
                    "linear-gradient(to right, hsl(var(--primary)), hsl(var(--primary)), transparent)",
                  ],
                }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

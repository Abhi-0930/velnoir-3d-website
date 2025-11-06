import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export const CTA = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Animated Background with Neon Glow */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-card to-black" />
      
      {/* Glowing Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* Neon Border Effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: [
            "linear-gradient(0deg, transparent 0%, hsl(var(--primary)/0.2) 50%, transparent 100%)",
            "linear-gradient(90deg, transparent 0%, hsl(var(--primary)/0.2) 50%, transparent 100%)",
            "linear-gradient(180deg, transparent 0%, hsl(var(--primary)/0.2) 50%, transparent 100%)",
            "linear-gradient(270deg, transparent 0%, hsl(var(--primary)/0.2) 50%, transparent 100%)",
            "linear-gradient(0deg, transparent 0%, hsl(var(--primary)/0.2) 50%, transparent 100%)",
          ],
        }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          {/* Main Heading */}
          <motion.h2
            className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter"
            animate={{
              textShadow: [
                "0 0 20px hsl(var(--primary)/0.5)",
                "0 0 40px hsl(var(--primary)/0.8)",
                "0 0 20px hsl(var(--primary)/0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Experience VELNOIR
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="text-2xl md:text-3xl text-muted-foreground mb-12 tracking-wide"
          >
            Where luxury transcends expectations
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button variant="hero" size="lg" className="min-w-[200px]">
              Shop Now
            </Button>
            <Button variant="premium" size="lg" className="min-w-[200px]">
              Visit Store
            </Button>
          </motion.div>

          {/* Decorative Elements */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-20 flex justify-center gap-8"
          >
            {["Worldwide Shipping", "Limited Edition", "Premium Quality"].map((text, index) => (
              <motion.div
                key={text}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 1 + index * 0.2 }}
                className="hidden md:flex flex-col items-center gap-2"
              >
                <div className="w-2 h-2 bg-primary rounded-full animate-glow" />
                <span className="text-sm tracking-wider uppercase text-muted-foreground">
                  {text}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Glow Line */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-px"
        animate={{
          background: [
            "linear-gradient(90deg, transparent 0%, hsl(var(--primary)) 50%, transparent 100%)",
            "linear-gradient(90deg, transparent 50%, hsl(var(--primary)) 100%, transparent 100%)",
            "linear-gradient(90deg, transparent 0%, hsl(var(--primary)) 50%, transparent 100%)",
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </section>
  );
};

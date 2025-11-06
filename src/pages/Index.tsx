import { Hero3D } from "@/components/Hero3D";
import { CollectionGallery } from "@/components/CollectionGallery";
import { MaterialShowcase } from "@/components/MaterialShowcase";
import { BrandStory } from "@/components/BrandStory";
import { CTA } from "@/components/CTA";

const Index = () => {
  return (
    <main className="bg-background text-foreground overflow-x-hidden">
      <Hero3D />
      <CollectionGallery />
      <MaterialShowcase />
      <BrandStory />
      <CTA />
    </main>
  );
};

export default Index;

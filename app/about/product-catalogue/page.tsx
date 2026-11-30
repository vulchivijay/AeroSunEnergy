import { getRequestTranslations } from '@/lib/serverLocale';
import { ProductCatalogueHeroSections } from '@/app/components/pages/product-catalogue/ProductCatalogueHeroSections';
import { ProductCatalogueCommercialSections } from '@/app/components/pages/product-catalogue/ProductCatalogueCommercialSections';
import { ProductCatalogueOffGridSections } from '@/app/components/pages/product-catalogue/ProductCatalogueOffGridSections';
import { ProductCatalogueWindSections } from '@/app/components/pages/product-catalogue/ProductCatalogueWindSections';
import { ProductCatalogueConsultationSections } from '@/app/components/pages/product-catalogue/ProductCatalogueConsultationSections';
import { ProductCatalogueContactSections } from '@/app/components/pages/product-catalogue/ProductCatalogueContactSections';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function ProductCataloguePage() {
  const t = await getRequestTranslations()

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><ProductCatalogueHeroSections t={t} /></ScrollReveal>

      <ScrollReveal><ProductCatalogueCommercialSections t={t} /></ScrollReveal>

      <ScrollReveal><ProductCatalogueOffGridSections t={t} /></ScrollReveal>

      <ScrollReveal><ProductCatalogueWindSections t={t} /></ScrollReveal>

      <ScrollReveal><ProductCatalogueConsultationSections t={t} /></ScrollReveal>

      <ScrollReveal><ProductCatalogueContactSections t={t} /></ScrollReveal>
    </main>
  )
}

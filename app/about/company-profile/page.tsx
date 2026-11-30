import { getRequestTranslations } from '@/lib/serverLocale';
import { CompanyProfileHeroSections } from '@/app/components/pages/company-profile/CompanyProfileHeroSections';
import { CompanyProfileVisionAndMissionSections } from '@/app/components/pages/company-profile/CompanyProfileVisionAndMissionSections';
import { CompanyProfileSolutionsAndProductsSections } from '@/app/components/pages/company-profile/CompanyProfileSolutionsAndProductsSections';
import { CompanyProfileInnovationSections } from '@/app/components/pages/company-profile/CompanyProfileInnovationSections';
import { CompanyProfileCustomersAndQualitySections } from '@/app/components/pages/company-profile/CompanyProfileCustomersAndQualitySections';
import { CompanyProfilePartnershipAndFutureSections } from '@/app/components/pages/company-profile/CompanyProfilePartnershipAndFutureSections';
import { CompanyProfileContactSections } from '@/app/components/pages/company-profile/CompanyProfileContactSections';
import { ScrollReveal } from '@/app/components/ui/ScrollReveal';

export default async function CompanyProfilePage() {
  const t = await getRequestTranslations();

  return (
    <main className="overflow-hidden bg-white text-slate-900">
      <ScrollReveal><CompanyProfileHeroSections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfileVisionAndMissionSections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfileSolutionsAndProductsSections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfileInnovationSections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfileCustomersAndQualitySections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfilePartnershipAndFutureSections t={t} /></ScrollReveal>
      <ScrollReveal><CompanyProfileContactSections t={t} /></ScrollReveal>
    </main>
  );
}

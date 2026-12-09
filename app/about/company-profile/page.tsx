import { getRequestTranslations } from '@/lib/serverLocale';
import { AboutSubpagesNavigation } from '@/app/components/pages/about/AboutSubpagesNavigation';
import { CompanyProfileHeroSections } from '@/app/components/pages/company-profile/CompanyProfileHeroSections';
import { CompanyProfileVisionAndMissionSections } from '@/app/components/pages/company-profile/CompanyProfileVisionAndMissionSections';
import { CompanyProfileSolutionsAndProductsSections } from '@/app/components/pages/company-profile/CompanyProfileSolutionsAndProductsSections';
import { CompanyProfileInnovationSections } from '@/app/components/pages/company-profile/CompanyProfileInnovationSections';
import { CompanyProfileCustomersAndQualitySections } from '@/app/components/pages/company-profile/CompanyProfileCustomersAndQualitySections';
import { CompanyProfilePartnershipAndFutureSections } from '@/app/components/pages/company-profile/CompanyProfilePartnershipAndFutureSections';
import { CompanyProfileContactSections } from '@/app/components/pages/company-profile/CompanyProfileContactSections';

export default async function CompanyProfilePage() {
  const t = await getRequestTranslations();

  return (
    <main className="overflow-hidden bg-[#f6f5eb] text-[#173c32]">
      <AboutSubpagesNavigation t={t} currentPage="companyProfile" />
      <CompanyProfileHeroSections t={t} />
      <CompanyProfileVisionAndMissionSections t={t} />
      <CompanyProfileSolutionsAndProductsSections t={t} />
      <CompanyProfileInnovationSections t={t} />
      <CompanyProfileCustomersAndQualitySections t={t} />
      <CompanyProfilePartnershipAndFutureSections t={t} />
      <CompanyProfileContactSections t={t} />
    </main>
  );
}

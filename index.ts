export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  category: 'printing' | 'vision' | 'automation' | 'support';
  fullDesc: string;
  features: string[];
  applications?: string[];
  iconName: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  useCases: string[];
  badge: string;
  stats?: string;
  iconName: string;
}

export interface ConsultationFormState {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  plantLocation: string;
  industry: string;
  productBagType: string;
  productionLineDetails: string;
  currentPrinterController: string;
  numberOfLines: string;
  currentProblemRequirement: string;
}

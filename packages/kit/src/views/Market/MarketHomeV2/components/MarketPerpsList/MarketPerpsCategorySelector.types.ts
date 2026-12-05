// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export interface ICategoryTab {
  tabId: string;
  name: string;
}

export interface IMarketPerpsCategorySelectorProps {
  categories: ICategoryTab[];
  selectedCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
  containerStyle?: Record<string, unknown>;
}

export interface CountryOption {
  id: string;
  name: string;
  value: string;
}

export interface CountryFilterBarProps {
  countries: CountryOption[];
  selectedCountries: string[];
  onCountryChange: (selected: string[]) => void;
  className?: string;
}

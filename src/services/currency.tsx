/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CurrencyConfig {
  code: string;
  symbol: string;
  name: string;
  rate: number; // 1 USD = X Currency
  flag: string;
}

export const SUPPORTED_CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1.0, flag: '🇺🇸' },
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', rate: 83.5, flag: '🇮🇳' },
  { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, flag: '🇪🇺' },
  { code: 'GBP', symbol: '£', name: 'British Pound', rate: 0.78, flag: '🇬🇧' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 1.37, flag: '🇨🇦' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.50, flag: '🇦🇺' },
  { code: 'AED', symbol: 'AED', name: 'UAE Dirham', rate: 3.67, flag: '🇦🇪' },
];

interface CurrencyContextType {
  selectedCurrency: CurrencyConfig;
  setCurrencyByCode: (code: string) => void;
  formatPrice: (usdAmount: number, decimalPlaces?: number, regionalPrices?: Record<string, number>) => string;
  detectedRegion: string;
  isDetecting: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [selectedCurrency, setSelectedCurrency] = useState<CurrencyConfig>(SUPPORTED_CURRENCIES[0]);
  const [detectedRegion, setDetectedRegion] = useState<string>('Unknown');
  const [isDetecting, setIsDetecting] = useState<boolean>(true);

  // Set currency code manually
  const setCurrencyByCode = (code: string) => {
    const found = SUPPORTED_CURRENCIES.find((c) => c.code === code);
    if (found) {
      setSelectedCurrency(found);
      localStorage.setItem('user_preferred_currency', code);
    }
  };

  // Convert and format price based on selected currency, with optional regional overrides
  const formatPrice = (
    usdAmount: number,
    decimalPlaces: number = 0,
    regionalPrices?: Record<string, number>
  ): string => {
    // Check if there is an explicit override for the selected currency
    if (regionalPrices && regionalPrices[selectedCurrency.code] !== undefined) {
      const customAmount = regionalPrices[selectedCurrency.code];
      const formatted = new Intl.NumberFormat(undefined, {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
      }).format(customAmount);
      return `${selectedCurrency.symbol}${formatted}`;
    }

    const converted = usdAmount * selectedCurrency.rate;
    
    // Nice rounding for elegant display, e.g. end in 00 or 99 or neat integers
    let finalAmount = converted;
    if (selectedCurrency.code === 'INR' && converted > 1000) {
      // Round to nearest 100 INR for cleaner pricing tables if needed, or keep exact
      finalAmount = Math.round(converted / 100) * 100;
    } else if (decimalPlaces === 0) {
      finalAmount = Math.round(converted);
    }

    const formatted = new Intl.NumberFormat(undefined, {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }).format(finalAmount);

    return `${selectedCurrency.symbol}${formatted}`;
  };

  useEffect(() => {
    const savedCurrency = localStorage.getItem('user_preferred_currency');
    let hasSavedPreference = false;
    
    // 1. If user previously chose a preference, honor it initially
    if (savedCurrency) {
      const found = SUPPORTED_CURRENCIES.find((c) => c.code === savedCurrency);
      if (found) {
        setSelectedCurrency(found);
        hasSavedPreference = true;
      }
    }

    // 2. Fallback detection mechanism using Timezone & Languages first (instant, secure)
    let initialDetectedCode = 'USD';
    let initialRegionName = 'United States';

    if (!hasSavedPreference) {
      try {
        const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const languages = navigator.languages || [navigator.language];
        const isIndianLocale = languages.some((l) => l.includes('IN') || l.includes('-in'));

        if (timeZone === 'Asia/Kolkata' || isIndianLocale) {
          initialDetectedCode = 'INR';
          initialRegionName = 'India';
        } else if (timeZone.startsWith('Europe/')) {
          if (timeZone === 'Europe/London') {
            initialDetectedCode = 'GBP';
            initialRegionName = 'United Kingdom';
          } else {
            initialDetectedCode = 'EUR';
            initialRegionName = 'Europe';
          }
        } else if (timeZone.startsWith('Australia/')) {
          initialDetectedCode = 'AUD';
          initialRegionName = 'Australia';
        } else if (timeZone.startsWith('America/Toronto')) {
          initialDetectedCode = 'CAD';
          initialRegionName = 'Canada';
        } else if (timeZone.startsWith('Asia/Dubai')) {
          initialDetectedCode = 'AED';
          initialRegionName = 'United Arab Emirates';
        }

        const matchingCur = SUPPORTED_CURRENCIES.find((c) => c.code === initialDetectedCode);
        if (matchingCur) {
          setSelectedCurrency(matchingCur);
          setDetectedRegion(initialRegionName);
        }
      } catch (e) {
        console.warn('Locale-based timezone fallback detection failed', e);
      }
    }

    // 3. Make non-blocking async call to Geo-IP services with robust fallback chain to double check accurately
    const detectGeoIP = async () => {
      const urls = [
        { url: 'https://ipapi.co/json/', type: 'ipapi' },
        { url: 'https://ipwho.is/', type: 'ipwhois' },
        { url: 'https://freeipapi.com/api/json', type: 'freeipapi' }
      ];

      let countryCode = '';
      let countryName = '';

      for (const service of urls) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000); // 3s timeout per service

        try {
          const response = await fetch(service.url, { signal: controller.signal });
          if (response.ok) {
            const data = await response.json();
            if (service.type === 'ipapi' && data && data.country_code) {
              countryCode = data.country_code;
              countryName = data.country_name || data.country || '';
            } else if (service.type === 'ipwhois' && data && data.success && data.country_code) {
              countryCode = data.country_code;
              countryName = data.country || '';
            } else if (service.type === 'freeipapi' && data && data.countryCode) {
              countryCode = data.countryCode;
              countryName = data.countryName || '';
            }

            if (countryCode) {
              clearTimeout(timeoutId);
              break; // Successfully got the geographic info
            }
          }
        } catch (err) {
          console.warn(`Geo-IP detection failed via ${service.url}:`, err);
        } finally {
          clearTimeout(timeoutId);
        }
      }

      if (countryCode) {
        setDetectedRegion(countryName || countryCode);

        // Map country code to currency
        let matchedCode = 'USD';
        const upperCountry = countryCode.toUpperCase();
        if (upperCountry === 'IN') matchedCode = 'INR';
        else if (['FR', 'DE', 'IT', 'ES', 'NL', 'BE', 'AT', 'FI', 'IE', 'PT', 'GR', 'LU', 'EE', 'CY', 'LV', 'LT', 'MT', 'SK', 'SI', 'HR'].includes(upperCountry)) matchedCode = 'EUR';
        else if (upperCountry === 'GB') matchedCode = 'GBP';
        else if (upperCountry === 'CA') matchedCode = 'CAD';
        else if (upperCountry === 'AU') matchedCode = 'AUD';
        else if (upperCountry === 'AE') matchedCode = 'AED';

        const matchingCur = SUPPORTED_CURRENCIES.find((c) => c.code === matchedCode);
        if (matchingCur) {
          // Only update selected currency if user doesn't have a saved preference
          if (!hasSavedPreference) {
            setSelectedCurrency(matchingCur);
          }
        }
      }

      setIsDetecting(false);
    };

    detectGeoIP();
  }, []);

  return (
    <CurrencyContext.Provider value={{ selectedCurrency, setCurrencyByCode, formatPrice, detectedRegion, isDetecting }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (context === undefined) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}

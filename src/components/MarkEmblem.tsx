import React from 'react';

export type EmblemKind =
  | 'categories'
  | 'accreditation'
  | 'iso22000'
  | 'fssc22000'
  | 'sqf'
  | 'brc'
  | 'tqf'
  | 'cas'
  | 'haccp'
  | 'threeoneq'
  | 'ghp'
  | 'organic'
  | 'green'
  | 'health';

interface MarkEmblemProps {
  kind: EmblemKind;
  className?: string;
}

export const MarkEmblem: React.FC<MarkEmblemProps> = ({ kind, className = 'w-16 h-16' }) => {
  switch (kind) {
    case 'tqf':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="TQF 台灣優良食品標章示意圖">
          <rect x="6" y="6" width="68" height="68" rx="14" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.5" />
          <circle cx="40" cy="33" r="17" fill="#DC2626" />
          <circle cx="40" cy="33" r="13.5" fill="#FFFFFF" />
          <circle cx="35" cy="29" r="2" fill="#DC2626" />
          <circle cx="45" cy="29" r="2" fill="#DC2626" />
          <path d="M32 35 Q40 43 48 35" fill="none" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M43 38 Q46 42 48 38" fill="#DC2626" />
          <text x="40" y="65" textAnchor="middle" fontSize="14" fontWeight="800" fill="#B91C1C" fontFamily="sans-serif">
            TQF
          </text>
        </svg>
      );

    case 'cas':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="CAS 台灣優良農產品標章示意圖">
          <circle cx="40" cy="40" r="34" fill="#FFFFFF" stroke="#DC2626" strokeWidth="3.5" />
          <circle cx="40" cy="40" r="24" fill="none" stroke="#DC2626" strokeWidth="1.5" />
          <text x="40" y="23" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#DC2626">
            台灣優良農產品
          </text>
          <text x="40" y="48" textAnchor="middle" fontSize="22" fontWeight="900" fill="#DC2626" fontFamily="sans-serif">
            CAS
          </text>
          <text x="40" y="62" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#DC2626">
            第888888號
          </text>
        </svg>
      );

    case 'haccp':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="HACCP 食品安全管制系統驗證示意圖">
          <circle cx="40" cy="40" r="34" fill="#1E3A8A" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M26 30 L38 42 L56 22" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="40" y="57" textAnchor="middle" fontSize="13" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            HACCP
          </text>
          <text x="40" y="68" textAnchor="middle" fontSize="6.5" fill="#BFDBFE">
            衛福部驗證
          </text>
        </svg>
      );

    case 'sqf':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="SQF 安全品質食品驗證示意圖">
          <rect x="6" y="14" width="68" height="52" rx="8" fill="#0369A1" stroke="#0284C7" strokeWidth="2" />
          <circle cx="24" cy="36" r="10" fill="none" stroke="#FFFFFF" strokeWidth="1.8" />
          <path d="M14 36 H34 M24 26 V46" stroke="#FFFFFF" strokeWidth="1.4" />
          <text x="53" y="41" textAnchor="middle" fontSize="17" fontWeight="800" fill="#FFFFFF" fontFamily="sans-serif">
            SQF
          </text>
          <text x="40" y="57" textAnchor="middle" fontSize="7" fontWeight="600" letterSpacing="1.5" fill="#E0F2FE">
            SAFE QUALITY FOOD
          </text>
        </svg>
      );

    case 'brc':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="BRC 英國零售商協會驗證示意圖">
          <rect x="10" y="8" width="60" height="64" rx="6" fill="#65A30D" stroke="#4D7C0F" strokeWidth="2" />
          <path d="M26 24 L37 34 L56 16" fill="none" stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="40" y="50" textAnchor="middle" fontSize="17" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif">
            BRC
          </text>
          <text x="40" y="63" textAnchor="middle" fontSize="9" fontWeight="700" fill="#ECFCCB">
            FOOD
          </text>
        </svg>
      );

    case 'fssc22000':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="FSSC 22000 驗證示意圖">
          <rect x="6" y="14" width="68" height="52" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <circle cx="25" cy="40" r="11" fill="none" stroke="#059669" strokeWidth="3.5" strokeDasharray="46 18" />
          <text x="53" y="43" textAnchor="middle" fontSize="14" fontWeight="800" fill="#065F46" fontFamily="sans-serif">
            FSSC
          </text>
          <text x="53" y="54" textAnchor="middle" fontSize="8" fontWeight="700" fill="#059669">
            22000 · GFSI
          </text>
        </svg>
      );

    case 'iso22000':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="ISO 22000 國際標準示意圖">
          <rect x="8" y="10" width="64" height="60" rx="8" fill="#1D4ED8" />
          <ellipse cx="40" cy="40" rx="22" ry="22" fill="none" stroke="#93C5FD" strokeWidth="1.8" />
          <ellipse cx="40" cy="40" rx="11" ry="22" fill="none" stroke="#93C5FD" strokeWidth="1.4" />
          <line x1="18" y1="40" x2="62" y2="40" stroke="#93C5FD" strokeWidth="1.4" />
          <rect x="14" y="29" width="52" height="22" fill="#1D4ED8" />
          <text x="40" y="46" textAnchor="middle" fontSize="18" fontWeight="900" fill="#FFFFFF" fontFamily="sans-serif">
            ISO
          </text>
          <text x="40" y="65" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#DBEAFE">
            22000
          </text>
        </svg>
      );

    case 'threeoneq':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="3章1Q 學校午餐食材標章示意圖">
          <rect x="8" y="8" width="29" height="29" rx="6" fill="#059669" />
          <text x="22.5" y="26" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
            TAP
          </text>
          <rect x="43" y="8" width="29" height="29" rx="6" fill="#16A34A" />
          <text x="57.5" y="26" textAnchor="middle" fontSize="9" fontWeight="800" fill="#FFFFFF">
            有機
          </text>
          <rect x="8" y="43" width="29" height="29" rx="6" fill="#DC2626" />
          <text x="22.5" y="61" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#FFFFFF">
            CAS
          </text>
          <rect x="43" y="43" width="29" height="29" rx="6" fill="#0F172A" />
          <rect x="49" y="49" width="6" height="6" fill="#FFFFFF" />
          <rect x="60" y="49" width="6" height="6" fill="#FFFFFF" />
          <rect x="49" y="60" width="6" height="6" fill="#FFFFFF" />
          <rect x="58" y="58" width="8" height="8" fill="#FFFFFF" />
        </svg>
      );

    case 'ghp':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="GHP 餐飲衛生管理分級評核標章示意圖">
          <rect x="8" y="8" width="64" height="64" rx="12" fill="#FFF1F2" stroke="#BE123C" strokeWidth="2.5" />
          <path d="M26 30 C26 20 54 20 54 30 C58 32 58 40 50 41 L50 45 L30 45 L30 41 C22 40 22 32 26 30 Z" fill="#FFFFFF" stroke="#BE123C" strokeWidth="2" />
          <circle cx="40" cy="34" r="9" fill="#BE123C" />
          <text x="40" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="#FFFFFF">
            優
          </text>
          <text x="40" y="59" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#9F1239">
            GHP 優/良
          </text>
        </svg>
      );

    case 'organic':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="有機農產品標章示意圖">
          <circle cx="40" cy="40" r="34" fill="#15803D" />
          <path d="M40 54 C40 38 52 28 60 28 C60 40 50 50 40 54 Z" fill="#BBF7D0" />
          <path d="M40 54 C40 40 28 32 22 32 C22 42 30 50 40 54 Z" fill="#86EFAC" />
          <text x="40" y="66" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
            有機農產品
          </text>
        </svg>
      );

    case 'green':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="綠色餐廳驗證示意圖">
          <rect x="8" y="10" width="64" height="60" rx="12" fill="#ECFDF5" stroke="#047857" strokeWidth="2.5" />
          <path d="M40 20 C52 20 58 30 54 42 C48 52 34 52 28 44 C24 34 30 20 40 20 Z" fill="#10B981" />
          <path d="M40 26 V52" stroke="#ECFDF5" strokeWidth="2" strokeLinecap="round" />
          <text x="40" y="63" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#065F46">
            綠色餐廳
          </text>
        </svg>
      );

    case 'health':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="健康食品小綠人標章示意圖">
          <circle cx="40" cy="40" r="34" fill="#FFFFFF" stroke="#15803D" strokeWidth="3.5" />
          <circle cx="40" cy="24" r="4.5" fill="#84CC16" />
          <path d="M24 30 Q40 44 56 30 L48 52 L40 44 L32 52 Z" fill="#84CC16" stroke="#15803D" strokeWidth="1.5" />
          <text x="40" y="64" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#15803D">
            健康食品
          </text>
        </svg>
      );

    case 'accreditation':
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="認證與驗證層級示意圖">
          <rect x="14" y="10" width="52" height="16" rx="4" fill="#0F172A" />
          <text x="40" y="21" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
            認證單位 TAF
          </text>
          <path d="M40 26 V33" stroke="#64748B" strokeWidth="2" />
          <rect x="14" y="33" width="52" height="16" rx="4" fill="#059669" />
          <text x="40" y="44" textAnchor="middle" fontSize="8" fontWeight="700" fill="#FFFFFF">
            驗證機構
          </text>
          <path d="M40 49 V56" stroke="#64748B" strokeWidth="2" />
          <rect x="14" y="56" width="52" height="16" rx="4" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="1.5" />
          <text x="40" y="67" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A">
            食品業者標章
          </text>
        </svg>
      );

    case 'categories':
    default:
      return (
        <svg viewBox="0 0 80 80" className={className} aria-label="食品驗證三層分類示意圖">
          <circle cx="40" cy="40" r="32" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
          <circle cx="40" cy="40" r="22" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <circle cx="40" cy="40" r="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
          <text x="40" y="17" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#1E40AF">
            國際性
          </text>
          <text x="40" y="27" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#047857">
            全國性
          </text>
          <text x="40" y="42" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#B45309">
            地方性
          </text>
        </svg>
      );
  }
};

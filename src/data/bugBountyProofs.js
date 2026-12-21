import nasaLetterImg from '../assets/proofs/nasa-vdp-letter.jpg';
import readmeBountyImg from '../assets/proofs/readme-3000-bounty.jpg';
import microsoftMsrcImg from '../assets/proofs/microsoft-msrc-hof.jpg';
import jpmorganHofImg from '../assets/proofs/jpmorgan-hof.jpg';
import ferrariHofImg from '../assets/proofs/ferrari-hof.jpg';
import requestBountyImg from '../assets/proofs/request-800eur-bounty.jpg';
import zoraBountyImg from '../assets/proofs/zora-usdc-bounty.jpg';
import ibmPsirtImg from '../assets/proofs/ibm-psirt-hof.jpg';
import philipsHohImg from '../assets/proofs/philips-hoh.jpg';
import nokiaHofImg from '../assets/proofs/nokia-hof.jpg';
import idealoSwagImg from '../assets/proofs/idealo-swag-letter.jpg';
import lgLetterImg from '../assets/proofs/lg-letter-appreciation.jpg';
import paytmCert1Img from '../assets/proofs/paytm-cert-1.jpg';
import paytmCert2Img from '../assets/proofs/paytm-cert-2.jpg';
import ideagenCertImg from '../assets/proofs/ideagen-certificate.jpg';
import porscheAckImg from '../assets/proofs/porsche-acknowledgment.jpg';
import geaHofImg from '../assets/proofs/gea-hof.jpg';
import commendSsrfImg from '../assets/proofs/commend-blind-ssrf.jpg';
import smartvalorImg from '../assets/proofs/smartvalor-disclosure.jpg';
import decosGraphqlImg from '../assets/proofs/decos-graphql-disclosure.jpg';

export const DRIVE_PROOFS_FOLDER_URL =
  'https://drive.google.com/drive/folders/1pT1ZMxZNGzS8OITFvr7o1EtXUAyxEOxD?usp=drive_link';

export const bugBountyProofs = [
  {
    id: 'nasa-vdp-letter',
    organization: 'NASA',
    title: 'Official Letter of Recognition (VDP)',
    category: 'certificates',
    badge: 'letter of recognition',
    date: 'Dec 17, 2025',
    impact: 'Signed by NASA Acting SAISO',
    summary:
      'Formal appreciation letter from the National Aeronautics and Space Administration (OCIO) recognizing responsible discovery and reporting of an unknown vulnerability under NASA VDP.',
    image: nasaLetterImg,
    featured: true
  },
  {
    id: 'readme-3000-bounty',
    organization: 'ReadMe',
    title: 'Critical 2FA Bypass - $3,000 Bounty',
    category: 'bounties',
    badge: '$3,000 USD · critical',
    date: 'Aug 25, 2026',
    impact: 'Critical severity · $3,000 payout',
    summary:
      'Assessed as Critical severity for a Two-Factor Authentication (2FA) bypass vulnerability in ReadMe with full video PoC, awarded a $3,000 USD bug bounty.',
    image: readmeBountyImg,
    featured: true
  },
  {
    id: 'microsoft-msrc-hof',
    organization: 'Microsoft (MSRC)',
    title: '3x Online Services Security Acknowledgments',
    category: 'hall-of-fame',
    badge: '3x MSRC HoF',
    date: 'Jan – Mar 2026',
    impact: 'Microsoft Online Services',
    summary:
      'Recognized three consecutive times (Jan 31, Feb 28, Mar 31, 2026) on the Microsoft Security Response Center (MSRC) Researcher Acknowledgments portal for Online Services.',
    image: microsoftMsrcImg,
    featured: true
  },
  {
    id: 'jpmorgan-hof',
    organization: 'J.P. Morgan Chase',
    title: 'Responsible Disclosure Hall of Fame',
    category: 'hall-of-fame',
    badge: 'hall of fame',
    date: '2025 – 2026',
    impact: 'Global Banking Infrastructure',
    summary:
      'Listed on J.P. Morgan Chase’s official Security Researcher Hall of Fame (disclosure.jpmorganchase.com) for responsible vulnerability reporting.',
    image: jpmorganHofImg,
    featured: true
  },
  {
    id: 'request-800eur-bounty',
    organization: 'Request Finance',
    title: '800 EUR Security Disclosure Bounty',
    category: 'bounties',
    badge: '€800 EUR bounty',
    date: 'Sep 14, 2026',
    impact: '€800 EUR payout',
    summary:
      'Awarded an 800 EUR bounty after full triage of vulnerability impact, exploitability, and detailed proof-of-concept report quality.',
    image: requestBountyImg,
    featured: false
  },
  {
    id: 'zora-usdc-bounty',
    organization: 'Zora',
    title: '100 USDC Bounty - Exposed RPC Key',
    category: 'bounties',
    badge: '100 USDC bounty',
    date: 'Jul 1, 2026',
    impact: '100 USDC on Base',
    summary:
      'Confirmed responsible disclosure of an exposed RPC key artifact; Zora Security revoked the key, closed access paths, and awarded a 100 USDC bounty.',
    image: zoraBountyImg,
    featured: false
  },
  {
    id: 'ferrari-hof',
    organization: 'Ferrari S.p.A.',
    title: 'Ferrari Security Hall of Fame',
    category: 'hall-of-fame',
    badge: 'hall of fame',
    date: '2025 – 2026',
    impact: 'ferrari.com VDP',
    summary:
      'Inducted into Ferrari’s official Responsible Disclosure Programme Hall of Fame on ferrari.com for identifying and reporting web security flaws.',
    image: ferrariHofImg,
    featured: false
  },
  {
    id: 'idealo-swag-letter',
    organization: 'idealo internet GmbH',
    title: 'White Hat Hacker Swag & Official Letter',
    category: 'bounties',
    badge: 'swag + letter',
    date: 'Feb 7, 2026',
    impact: 'Physical recognition & letter',
    summary:
      'Received an official signed thank-you letter and White Hat Hacker swag kit from the idealo Security Team for improving platform security.',
    image: idealoSwagImg,
    featured: false
  },
  {
    id: 'ibm-psirt-hof',
    organization: 'IBM PSIRT',
    title: 'IBM 2025 Security Disclosure Credit',
    category: 'hall-of-fame',
    badge: 'PSIRT credit',
    date: '2025',
    impact: 'IBM Product Security News',
    summary:
      'Credited on IBM Product Security Incident Response Team (IBM PSIRT News - Disclosures for 2025) for responsible vulnerability reporting.',
    image: ibmPsirtImg,
    featured: false
  },
  {
    id: 'philips-hoh',
    organization: 'Philips',
    title: 'Coordinated Vulnerability Hall of Honors',
    category: 'hall-of-fame',
    badge: '2026 hall of honors',
    date: '2026',
    impact: 'Healthcare & Digital',
    summary:
      'Listed as the first reporter of a newly acknowledged vulnerability in the 2026 Philips Coordinated Vulnerability Disclosure Hall of Honors.',
    image: philipsHohImg,
    featured: false
  },
  {
    id: 'nokia-hof',
    organization: 'Nokia',
    title: 'Nokia Security Hall of Fame',
    category: 'hall-of-fame',
    badge: 'hall of fame',
    date: 'Oct 2025',
    impact: 'Telecom Infrastructure',
    summary:
      'Recognized in Nokia’s October 2025 Responsible Disclosure Hall of Fame (nokia.com/notices/responsible-disclosure/) for discovering new vulnerabilities.',
    image: nokiaHofImg,
    featured: false
  },
  {
    id: 'lg-letter-appreciation',
    organization: 'LG Electronics',
    title: 'Official Letter of Appreciation',
    category: 'certificates',
    badge: 'PSIRT letter',
    date: 'Nov 10, 2025',
    impact: 'LG Security Response Team',
    summary:
      'Awarded an official Letter of Appreciation from LG Electronics Product Security Response Team for reporting a web security vulnerability.',
    image: lgLetterImg,
    featured: false
  },
  {
    id: 'paytm-cert-2',
    organization: 'Paytm',
    title: 'Certificate of Appreciation (#2)',
    category: 'certificates',
    badge: 'BBCERT #1100000207',
    date: 'May 14, 2026',
    impact: 'Paytm Bug Bounty',
    summary:
      'Second official Paytm Bug Bounty Certificate of Appreciation (BBCERT #1100000207) issued by the Paytm Security Team for responsible disclosure.',
    image: paytmCert2Img,
    featured: false
  },
  {
    id: 'paytm-cert-1',
    organization: 'Paytm',
    title: 'Certificate of Appreciation (#1)',
    category: 'certificates',
    badge: 'BBCERT #1100000199',
    date: 'Mar 11, 2026',
    impact: 'Paytm Bug Bounty',
    summary:
      'First official Paytm Bug Bounty Certificate of Appreciation (BBCERT #1100000199) recognizing valid vulnerability discovery in Paytm systems.',
    image: paytmCert1Img,
    featured: false
  },
  {
    id: 'ideagen-certificate',
    organization: 'Ideagen',
    title: 'Responsible Disclosure Certificate',
    category: 'certificates',
    badge: 'DocuSign verified',
    date: 'Jul 4, 2026',
    impact: 'Sensitive Info Disclosure',
    summary:
      'DocuSign-verified Responsible Disclosure Certificate issued by Ideagen for uncovering and reporting a sensitive information disclosure finding.',
    image: ideagenCertImg,
    featured: false
  },
  {
    id: 'gea-hof',
    organization: 'GEA Group',
    title: 'GEA Security Researchers Hall of Fame',
    category: 'hall-of-fame',
    badge: 'hall of fame',
    date: '2025 – 2026',
    impact: 'Industrial Engineering',
    summary:
      'Listed on GEA Group’s official Security Researchers Hall of Fame table for verified vulnerability reporting.',
    image: geaHofImg,
    featured: false
  },
  {
    id: 'porsche-acknowledgment',
    organization: 'Porsche AG',
    title: 'Porsche Information Security Acknowledgment',
    category: 'advisories',
    badge: 'PSIRT acknowledgment',
    date: 'Jan 16, 2026',
    impact: 'Dr. Ing. h.c. F. Porsche AG',
    summary:
      'Official security response from Porsche Information Security (Stuttgart) thanking Ninad for direct responsible disclosure and evaluation.',
    image: porscheAckImg,
    featured: false
  },
  {
    id: 'commend-blind-ssrf',
    organization: 'Commend',
    title: 'Blind SSRF in `next` Parameter',
    category: 'advisories',
    badge: 'blind SSRF · valid',
    date: 'Dec 8, 2025',
    impact: 'source.commend.com',
    summary:
      'Confirmed security disclosure (#WSO-633-26296) reporting a Blind Server-Side Request Forgery (SSRF) via the `next` parameter on source.commend.com.',
    image: commendSsrfImg,
    featured: false
  },
  {
    id: 'smartvalor-disclosure',
    organization: 'SMART VALOR',
    title: 'Exposed Production JS Token Disclosure',
    category: 'advisories',
    badge: 'valid finding',
    date: 'Apr 8, 2026',
    impact: 'smartvalor.com',
    summary:
      'Confirmed valid vulnerability disclosure for an exposed Freshchat widget token discovered inside production JavaScript bundles on smartvalor.com.',
    image: smartvalorImg,
    featured: false
  },
  {
    id: 'decos-graphql-disclosure',
    organization: 'Decos NL',
    title: 'Unauthenticated GraphQL Schema Visibility',
    category: 'advisories',
    badge: 'valid disclosure',
    date: 'Jan 6, 2026',
    impact: 'Decos Information Security',
    summary:
      'Acknowledged by Decos NL Information Security for reporting unauthenticated GraphQL schema visibility.',
    image: decosGraphqlImg,
    featured: false
  }
];

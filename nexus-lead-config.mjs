// Public configuration. Never add private keys here.
export default {
  "enabled": false,
  "privacyNoticeUrl": "https://ourcollectives.github.io/home/inquiry-privacy.html",
  "websiteId": "cf173405-c1f6-4587-aca5-66f1716f4786",
  "websiteOrigin": "https://ourcreativecollectives.github.io",
  "endpoint": "https://wkejqpvecvqxvmuumkrb.supabase.co/functions/v1/nexus-website-leads",
  "turnstileSiteKey": "0x4AAAAAAGee9CSTP0ixB04I",
  "formSelector": "#inquiryForm",
  "statusSelector": "#formMessage",
  "fields": {
    "name": [
      "name"
    ],
    "email": "email",
    "company": "company",
    "consent": "consent",
    "message": [
      {
        "name": "service",
        "label": "service"
      },
      {
        "name": "companyWebsite",
        "label": "companyWebsite"
      },
      {
        "name": "budget",
        "label": "budget"
      },
      {
        "name": "targetDate",
        "label": "targetDate"
      },
      {
        "name": "region",
        "label": "region"
      },
      {
        "name": "message",
        "label": "message"
      }
    ]
  },
  "legacyNoticeSelectors": [],
  "submitSelector": "#submitInquiry",
  "honeypot": "website_honeypot"
};

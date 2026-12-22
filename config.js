// Replace YOUR-REF with your Supabase Reference ID (Project Settings > General).
// Use straight quotes only. Never put the service-role key or any secret in this file: it is public.
window.AUTOFIXER_API = "https://etouufdbpftoazkjfdqz.supabase.co/functions/v1";
window.AUTOFIXER_ANON_KEY = ""; // leave empty: the functions are deployed with Verify JWT off
// Paystack payment page for the Ecoswitch plan. Must be the LIVE page, set to N10,000, before launch.
window.AUTOFIXER_PAYSTACK_URL = "https://paystack.shop/pay/5ffyr9yv7n";

// SCROLLING MESSAGE BAR at the top of the home page: your updates and ads for customers.
// Edit, add or delete lines. Each line is plain text, or {text:"...", href:"..."} to make it a link.
// Put **double stars** around words to make them bold. Keep each line short. Use straight quotes only.
window.AF_TICKER = [
  "**Repair now. Pay small small.** Send your mechanic's invoice to start",
  "Monthly **Drive-to-Own Lucky Draw**: spin and win early vehicle allocation",
  { text: "**Ecoswitch** (for financed vehicles): One approval, multiple repairs. Convert to CNG, pay small small.", href: "ecoswitch.html" },
  { text: "**Run a workshop?** Register with Autofixer", href: "#workshops" },
  { text: "Questions? **WhatsApp +234 909 132 6151**", href: "https://wa.me/2349091326151" }
];

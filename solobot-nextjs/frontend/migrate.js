const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\user\\Desktop\\solobot-agency\\solobotagency-v1\\Frontend\\solobot-agency\\src\\pages';
const destDir = 'C:\\Users\\user\\Desktop\\solobot-agency\\solobotagency-v1\\my-saas\\frontend\\app';

const mappings = {
  'HomePage.jsx': 'page.tsx',
  'PricingPage.jsx': 'pricing/page.tsx',
  'DashboardPage.jsx': 'dashboard/page.tsx',
  'AnalyticsPage.jsx': 'dashboard/Analytics/page.tsx',
  'AutomationPage.jsx': 'dashboard/Automation/page.tsx',
  'BillingPage.jsx': 'dashboard/Billing/page.tsx',
  'MarketplacePage.jsx': 'dashboard/Marketplace/page.tsx',
  'MyBotPage.jsx': 'dashboard/MyBot/page.tsx',
  'SettingPage.jsx': 'dashboard/Settings/page.tsx',
  'UsagePage.jsx': 'dashboard/Usage/page.tsx'
};

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

for (const [oldFile, newPath] of Object.entries(mappings)) {
  const fullSrc = path.join(srcDir, oldFile);
  const fullDest = path.join(destDir, newPath);
  
  if (fs.existsSync(fullSrc)) {
    let content = fs.readFileSync(fullSrc, 'utf-8');
    
    // Replace React imports if unnecessary
    // Fix image imports
    content = content.replace(/import logo from '\.\.\/assets\/(.*?)'/g, "import logo from '/assets/$1'");
    // Rename navigate to Next.js useRouter / Link
    content = content.replace(/onClick=\{\(\) => navigate\('signup'\)\}/g, "onClick={() => window.location.href='/sign-up'}");
    content = content.replace(/onClick=\{\(\) => navigate\('pricing'\)\}/g, "onClick={() => window.location.href='/pricing'}");
    // Ensure the folder exists
    fs.mkdirSync(path.dirname(fullDest), { recursive: true });
    
    // Check if it's a client component if it uses state or generic event handlers
    if (content.includes('useState') || content.includes('onClick')) {
      content = "'use client'\n\n" + content;
    }
    
    fs.writeFileSync(fullDest, content);
    console.log(`Migrated ${oldFile} to ${newPath}`);
  } else {
    console.log(`Source file not found: ${oldFile}`);
  }
}

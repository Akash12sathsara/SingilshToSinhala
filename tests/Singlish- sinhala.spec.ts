import { test, expect } from '@playwright/test';

/**
 * Data extracted from your Excel file.
 * Total scenarios: 34 (24 Positive, 10 Negative)
 */
const testData = [
  { id: 'Pos_Fun_0001', name: 'Convert simple present tense sentence', input: 'mama gedhara yanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0002', name: 'Convert polite request', input: 'karuNaakaralaa mata udhavvak karanna puLuvandha?', expected: 'කරුණාකරලා මට උදව්වක් කරන්න පුළුවන්ද?' },
  { id: 'Pos_Fun_0003', name: 'Convert compound sentence', input: 'mama gedhara yanavaa, habayi vahina nisaa dhaenma yanne naehae', expected: 'මම ගෙදර යනවා, හැබැයි වැසි නිසා දැන්ම යන්නේ නැහැ.' },
  { id: 'Pos_Fun_0004', name: 'Convert question sentence', input: 'oyaa kavadhdha enna hithan inne?', expected: 'ඔයා කවද්ද එන්න හිතන් ඉන්නේ?' },
  { id: 'Pos_Fun_0005', name: 'Convert imperative command', input: 'vahaama enna.', expected: 'වහාම එන්න.' },
  { id: 'Pos_Fun_0006', name: 'Convert negative sentence', input: 'mama bath kanavaa saha eya wathura bonavaa', expected: 'මම බත් කනවා සහ එයා වතුර බොනවා' },
  { id: 'Pos_Fun_0007', name: 'Convert past tense compound sentence', input: 'mama ehema karanne naehae.', expected: 'මම එහෙම කරන්නේ නැහැ.' },
  { id: 'Pos_Fun_0008', name: 'Convert greeting phrase', input: 'aayuboovan!', expected: 'ආයුබෝවන්!' },
  { id: 'Pos_Fun_0009', name: 'Convert informal phrasing', input: 'ehema karapan.', expected: 'එහෙම කරපන්.' },
  { id: 'Pos_Fun_0010', name: 'Convert tense (past)', input: 'mama iiyee gedhara giyaa.', expected: 'මම ඉයේ ගෙදර ගියා.' },
  { id: 'Pos_Fun_0011', name: 'Convert tense (future)', input: 'mama heta enavaa.', expected: 'මම හෙට එනවා.' },
  { id: 'Pos_Fun_0012', name: 'Convert plural pronoun usage', input: 'api yamu.', expected: 'අපි යමු.' },
  { id: 'Pos_Fun_0013', name: 'Convert repeated words', input: 'hari hari', expected: 'හරි හරි' },
  { id: 'Pos_Fun_0014', name: 'Convert joined words', input: 'mamagedharayanavaa', expected: 'මම ගෙදර යනවා' },
  { id: 'Pos_Fun_0015', name: 'Convert mixed Singlish + English', input: 'mama office yanna kalin email ekak evanna oonee.', expected: 'මම office යන්න කලින් email එකක් එවන්න ඕනේ.' },
  { id: 'Pos_Fun_0016', name: 'Convert place names', input: 'api trip eka Kandy valata yamudha.', expected: 'අපි trip එක Kandy වලට යමුද?' },
  { id: 'Pos_Fun_0017', name: 'Convert abbreviations', input: 'mata OTP eka evanna.', expected: 'මට OTP එක එවන්න.' },
  { id: 'Pos_Fun_0018', name: 'Convert punctuation marks', input: 'oyaa enavadha?', expected: 'ඔයා එනවද?' },
  { id: 'Pos_Fun_0019', name: 'Convert currency format', input: 'mata Rs. 500 oonee.', expected: 'මට Rs. 500 ඕනේ.' },
  { id: 'Pos_Fun_0020', name: 'Convert time format', input: 'mama 7.30 AM enavaa.', expected: 'මම 7.30 AM එනවා.' },
  { id: 'Pos_Fun_0021', name: 'Convert date format', input: '25/12/2025 mama gedhara innee.', expected: '25/12/2025 මම ගෙදර ඉන්නේ.' },
  { id: 'Pos_Fun_0022', name: 'Convert measurement units', input: 'mata kg 2 paan oonee.', expected: 'මට kg 2 පාන් ඕනේ.' },
  { id: 'Pos_Fun_0023', name: 'Convert line break input', input: 'mama gedhara yanavaa.oyaa enavadha maath ekka yanna?', expected: 'මම ගෙදර යනවා.\nඔයා එනවද මාත් එක්ක යන්න?' },
  { id: 'Pos_Fun_0024', name: 'Convert slang expression', input: 'ela machan! supiri!! dhaen monavadha karanne?', expected: 'ela machan! supiri!! dhaen monavadha karanne?' },

  { id: 'Neg_Fun_0001', name: 'Handle random gibberish', input: 'xxyyzzabc', expected: 'No meaningful Sinhala conversion' },
  { id: 'Neg_Fun_0002', name: 'Handle excessive repeated characters', input: 'mamaaaaa gedharaaaaa yanavaaaaa', expected: 'Incorrect or distorted Sinhala output' },
  { id: 'Neg_Fun_0003', name: 'Handle broken words', input: 'ma ma ge dhara ya na va', expected: 'Incorrect spacing / meaning loss' },
  { id: 'Neg_Fun_0004', name: 'Handle wrong Singlish spelling', input: 'mam gudr ynva', expected: '[Error: Empty input]' },
  { id: 'Neg_Fun_0005', name: 'Handle mixed symbols', input: 'mama @@@ gedhara !!! yanavaa ###', expected: '[Error: No content]' },
  { id: 'Neg_Fun_0006', name: 'Handle excessive spaces', input: 'mama   gedhara   yanavaa', expected: 'Formatting issues or spacing errors' },
  { id: 'Neg_Fun_0007', name: 'Handle English-only sentence', input: 'I am going home', expected: 'No Sinhala conversion' },
  { id: 'Neg_Fun_0008', name: 'Handle long random paragraph', input: 'mama mama mama ... (very long)', expected: '[Error: Input too long] or truncated' },
  { id: 'Neg_Fun_0009', name: 'Handle empty input', input: '', expected: 'No output shown' },
  { id: 'Neg_Fun_0010', name: 'Handle only numbers', input: '123456789', expected: 'No meaningful Sinhala conversion' },
];

test.describe('IT3040 Assignment: Swift Translator Automation', () => {

  test.beforeEach(async ({ page }) => {
    // Navigate to the translator and wait for it to load
    await page.goto('https://www.swifttranslator.com/', { waitUntil: 'networkidle' });
  });

  for (const scenario of testData) {
    test(`${scenario.id}: ${scenario.name} | SAVINDU`, async ({ page }, testInfo) => {
      // 1. Identify Input and Output fields
      const inputArea = page.getByPlaceholder("Input Your Singlish Text Here.");
      const outputArea = page.locator('div.bg-slate-50');

      // 2. Perform actions
      await inputArea.fill(scenario.input);

      // 3. Wait for real-time conversion
      await page.waitForTimeout(1000);

      // 4. Capture Actual Output
      const actualOutput = await outputArea.innerText();

      // 5. Log for Excel Reporting
      console.log(`TC ID: ${scenario.id}`);
      console.log(`Actual Output: ${actualOutput}`);

      // 6. Attach to report for easy copying
      testInfo.annotations.push({
        type: 'Actual Output (Sinhala)',
        description: actualOutput
      });

      // 7. Verify Result (Assertions)
      if (scenario.id.startsWith('Pos')) {
        await expect(outputArea).toHaveText(scenario.expected);
      } else {
        // For Negative scenarios, we expect mismatches or errors
        console.warn(`[NEG] ${scenario.id} captured result: ${actualOutput}`);
      }
    });
  }

});

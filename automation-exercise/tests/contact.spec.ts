import { test } from '../fixtures/test.fixture';

test('submit the contact us form', async ({ home, contact }) => {
  await home.open();
  await home.goToContactUs();
  await contact.submit('Playwright User', 'pw.contact@example.com', 'Test enquiry', 'This is an automated contact form test.');
});

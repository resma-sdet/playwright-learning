export const validUser = {
  name: 'Playwright Learner',
  email: `pw.learner.${Date.now()}@example.com`,
  password: 'Playwright@123',
  firstName: 'Playwright',
  lastName: 'Learner',
  company: 'QA Learning',
  address: '10 Test Street',
  country: 'India',
  state: 'Karnataka',
  city: 'Bengaluru',
  zipcode: '560001',
  mobile: '9876543210'
};

export const invalidCredentials = {
  email: 'not-a-real-user@example.com',
  password: 'WrongPassword123'
};

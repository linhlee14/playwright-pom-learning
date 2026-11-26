export const invalidLoginCases = [
  { title: 'wrong username and password', username: 'userTest', password: 'passwordTest', expected: 'Invalid credentials' },
  { title: 'wrong password',               username: 'Admin',       password: 'test',       expected: 'Invalid credentials' },
];

export const requiredFieldCases = [
  { title: 'both fields empty',  username: '',      password: '',         usernameMsg: 'Required', passwordMsg: 'Required' },
  { title: 'only username',      username: 'Admin', password: '',          usernameMsg: null,       passwordMsg: 'Required' },
  { title: 'only password',      username: '',      password: 'admin123', usernameMsg: 'Required', passwordMsg: null },
];
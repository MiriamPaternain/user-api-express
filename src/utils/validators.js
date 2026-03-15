function validateUser(data) {
  const { name, mail, phone } = data;

  if (!name || !/^[A-Za-z\s]+$/.test(name)) {
    return 'Invalid name';
  }

  if (!mail || !/^\S+@\S+\.\S+$/.test(mail)) {
    return 'Invalid email';
  }

  if (!phone || !/^[0-9]+$/.test(phone)) {
    return 'Invalid phone';
  }

  return null;
}

module.exports = { validateUser };

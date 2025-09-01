module.exports = function generateMatricule() {
  const prefix = 'ELE';
  const random = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}${random}`;
};

let cards = [];

export const getAllCards = () => cards;

export const getCardById = (id) =>
  cards.find(card => card.id == id);

export const createCard = (cardData) => {
  const newCard = { id: Date.now(), ...cardData };
  cards.push(newCard);
  return newCard;
};

export const updateCard = (id, updatedData) => {
  const index = cards.findIndex(card => card.id == id);
  if (index === -1) return null;

  cards[index] = { ...cards[index], ...updatedData };
  return cards[index];
};

export const deleteCard = (id) => {
  const index = cards.findIndex(card => card.id == id);
  if (index === -1) return false;

  cards.splice(index, 1);
  return true;
};
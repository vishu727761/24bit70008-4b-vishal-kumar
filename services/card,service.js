import * as CardModel from "../models/card,model.js";

export const getCards = (page = 1, limit = 10) => {
  const allCards = CardModel.getAllCards();

  const totalCards = allCards.length;
  const totalPages = Math.ceil(totalCards / limit);

  const start = (page - 1) * limit;
  const cards = allCards.slice(start, start + limit);

  return {
    totalCards,
    totalPages,
    currentPage: page,
    limit,
    cards
  };
};

export const getCard = CardModel.getCardById;
export const createCard = CardModel.createCard;
export const updateCard = CardModel.updateCard;
export const deleteCard = CardModel.deleteCard;
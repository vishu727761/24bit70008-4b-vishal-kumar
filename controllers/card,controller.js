import * as CardService from "../services/card,service.js";

export const getCards = (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;

  const result = CardService.getCards(page, limit);
  res.json(result);
};

export const getCardById = (req, res) => {
  const card = CardService.getCard(req.params.id);
  if (!card) {
    return res.status(404).json({ message: "Card not found" });
  }
  res.json(card);
};

export const createCard = (req, res) => {
  const { suit, value } = req.body || {};

  if (!suit || !value) {
    return res.status(400).json({
      message: "Suit and value are required"
    });
  }

  const newCard = CardService.createCard(req.body);
  res.status(201).json(newCard);
};

export const updateCard = (req, res) => {
  const updated = CardService.updateCard(req.params.id, req.body);
  if (!updated) {
    return res.status(404).json({ message: "Card not found" });
  }
  res.json(updated);
};

export const deleteCard = (req, res) => {
  const deleted = CardService.deleteCard(req.params.id);
  if (!deleted) {
    return res.status(404).json({ message: "Card not found" });
  }
  res.json({ message: "Card deleted successfully" });
};